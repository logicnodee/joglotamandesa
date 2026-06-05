<?php

namespace App\Http\Controllers;

use App\Models\Item;
use App\Models\Notification;
use App\Models\Payment;
use App\Models\Product;
use App\Models\Setting;
use App\Models\Transaction;
// use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Midtrans\Config;
use Midtrans\Snap;
use Pusher\PushNotifications\PushNotifications;

class OrderController extends Controller
{
    public function store(Request $request)
    {
        if ($request->filled('website')) {
            session()->put('access_denied', true);
            return redirect()->route('denied');
        }

        $request->validate([
            'nama_pelanggan' => 'required|string',
            'nomor_meja' => 'required|string',
            'jenis_pesanan' => 'required|string|in:takeaway,dinein',
            'items' => 'required|array|min:1',
            'items.*.id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.note' => 'nullable|string',
            'items.*.extras' => 'nullable|array',
        ]);



        try {
            // jalankan seluruh DB-critical logic di transaction untuk mencegah race
            $txResult = DB::transaction(function () use ($request) {
                $itemsTemp = [];
                $itemsForMidtrans = [];
                $subtotal = 0;

                // ambil semua product id unik dari request
                $productIds = collect($request->items)->pluck('id')->unique()->values()->all();

                // ambil dan lock rows supaya aman dari race condition
                $products = Product::with(['category', 'extras'])
                    ->whereIn('id', $productIds)
                    ->lockForUpdate()
                    ->get()
                    ->keyBy('id');

                // loop tiap item request — validasi stok & extras di sini (dengan lock)
                foreach ($request->items as $it) {
                    $prod = $products->get($it['id']);
                    if (!$prod) {
                        throw new \Exception("Produk dengan ID {$it['id']} tidak ditemukan.");
                    }

                    if ($prod->is_stock_available == 1) {
                        throw new \Exception("Menu {$prod->name} tidak tersedia saat ini.");
                    }

                    $qty = intval($it['quantity']);
                    if ($prod->stock < $qty) {
                        throw new \Exception("Stok untuk {$prod->name} tidak cukup. Tersisa: {$prod->stock}.");
                    }

                    // resolve extra(s) → kumpulkan nama-nama extra yang dipilih (validasi is_available == 0)
                    $selectedExtraNames = [];
                    if (!empty($it['extras'])) {
                        // it['extras'] mungkin array berisi objek {id,name,selected} atau scalar id
                        if (is_array($it['extras'])) {
                            foreach ($it['extras'] as $e) {
                                if (is_array($e) || is_object($e)) {
                                    $eArr = (array)$e;
                                    // jika ada flag selected => treat as selected
                                    if (!empty($eArr['selected'])) {
                                        if (!empty($eArr['id'])) {
                                            $extraModel = $prod->extras->firstWhere('id', $eArr['id']);
                                            if (!$extraModel) {
                                                throw new \Exception("Pilihan extra tidak ditemukan untuk produk {$prod->name}.");
                                            }
                                            if ($extraModel->is_available != 0) {
                                                throw new \Exception("Extra \"{$extraModel->name}\" untuk produk {$prod->name} tidak tersedia.");
                                            }
                                            $selectedExtraNames[] = $extraModel->name;
                                        } elseif (!empty($eArr['name'])) {
                                            // frontend mengirim nama langsung
                                            $selectedExtraNames[] = $eArr['name'];
                                        }
                                    } elseif (isset($eArr['id']) && !isset($eArr['selected'])) {
                                        // jika array tanpa 'selected', treat sebagai id yang dipilih
                                        $extraModel = $prod->extras->firstWhere('id', $eArr['id']);
                                        if ($extraModel) {
                                            if ($extraModel->is_available != 0) {
                                                throw new \Exception("Extra \"{$extraModel->name}\" untuk produk {$prod->name} tidak tersedia.");
                                            }
                                            $selectedExtraNames[] = $extraModel->name;
                                        }
                                    }
                                } else {
                                    // scalar (kemungkinan id string)
                                    $extraModel = $prod->extras->firstWhere('id', $e);
                                    if ($extraModel) {
                                        if ($extraModel->is_available != 0) {
                                            throw new \Exception("Extra \"{$extraModel->name}\" untuk produk {$prod->name} tidak tersedia.");
                                        }
                                        $selectedExtraNames[] = $extraModel->name;
                                    } else {
                                        // jika tidak ditemukan treat sebagai nama literal
                                        $selectedExtraNames[] = (string)$e;
                                    }
                                }
                            }

                            // fallback: jika tidak ada yang explicitly selected dan array ada, ambil first yang tersedia
                            if (empty($selectedExtraNames) && count($it['extras']) > 0) {
                                $first = $it['extras'][0];
                                if (is_array($first) || is_object($first)) {
                                    $fArr = (array)$first;
                                    if (!empty($fArr['id'])) {
                                        $m = $prod->extras->firstWhere('id', $fArr['id']);
                                        if ($m) {
                                            if ($m->is_available != 0) {
                                                throw new \Exception("Extra \"{$m->name}\" untuk produk {$prod->name} tidak tersedia.");
                                            }
                                            $selectedExtraNames[] = $m->name;
                                        }
                                    } elseif (!empty($fArr['name'])) {
                                        $selectedExtraNames[] = $fArr['name'];
                                    }
                                } else {
                                    $m = $prod->extras->firstWhere('id', $first);
                                    if ($m) {
                                        if ($m->is_available != 0) {
                                            throw new \Exception("Extra \"{$m->name}\" untuk produk {$prod->name} tidak tersedia.");
                                        }
                                        $selectedExtraNames[] = $m->name;
                                    } else {
                                        $selectedExtraNames[] = (string)$first;
                                    }
                                }
                            }
                        } else {
                            // bukan array — kemungkinan id string atau nama
                            if (is_string($it['extras'])) {
                                $m = $prod->extras->firstWhere('id', $it['extras']);
                                if ($m) {
                                    if ($m->is_available != 0) {
                                        throw new \Exception("Extra \"{$m->name}\" untuk produk {$prod->name} tidak tersedia.");
                                    }
                                    $selectedExtraNames[] = $m->name;
                                } else {
                                    // treat as literal name
                                    $selectedExtraNames[] = $it['extras'];
                                }
                            }
                        }
                    }

                    $selectedExtraNames = array_unique($selectedExtraNames);

                    // gabungkan nama extra jadi string (atau null kalau kosong)
                    $extraNamesStr = !empty($selectedExtraNames)
                        ? implode(', ', $selectedExtraNames)
                        : null;

                    $unit_price = $prod->total_price ?? $prod->price;
                    $total_price = $unit_price * $qty;

                    $itemsTemp[] = [
                        'product' => $prod,
                        'quantity' => $qty,
                        'note' => $it['note'] ?? '',
                        'extra_payload' => $it['extras'] ?? null,
                        'extra_names' => $extraNamesStr,
                        'total_price' => $total_price,
                    ];

                    $subtotal += $total_price;

                    $itemsForMidtrans[] = [
                        'id' => $prod->id,
                        'price' => $unit_price,
                        'quantity' => $qty,
                        'name' => $prod->name,
                    ];
                } // end foreach items request

                $setting = Setting::latest()->first();

                // konversi ke angka
                $serviceFee = $setting ? floatval($setting->biaya_layanan) : 0;
                $taxRate = $setting ? floatval($setting->pajak_transaksi) : 0;

                // hitung pajak
                $taxAmount = $subtotal * ($taxRate / 100);

                // tambahkan biaya layanan + pajak ke subtotal
                $subtotalWithFeeAndTax = $subtotal + $serviceFee + $taxAmount;

                // buat transaction
                $transaction = Transaction::create([
                    'nama_pelanggan' => $request->nama_pelanggan,
                    'kode_transaksi' => 'TRX-' . strtoupper(Str::random(8)),
                    'nomor_meja' => $request->nomor_meja,
                    'metode_pembayaran' => 'transfer',
                    'jenis_pesanan' => $request->jenis_pesanan,
                    'subtotal' => $subtotal,
                    'persentase_pajak' => $taxRate,
                    'tax' => $taxAmount,
                    'fee' => $serviceFee,
                    'total_pembayaran' => $subtotalWithFeeAndTax,
                ]);

                // prepare items untuk insert (batch)
                $itemsToInsert = [];
                foreach ($itemsTemp as $t) {
                    $itemName = $t['product']->name;
                    if (!empty($t['extra_names'])) {
                        $itemName .= ' - ' . $t['extra_names'];
                    }

                    $itemsToInsert[] = [
                        'id' => Str::uuid(),
                        'transaction_id' => $transaction->id,
                        'product_id' => $t['product']->id,
                        'name' => $t['product']->name,
                        'image' => $t['product']->image,
                        'type' => $t['product']->type,
                        'kategori' => optional($t['product']->category)->category_name ?? '-',
                        'quantity' => $t['quantity'],
                        'price' => $t['product']->price,
                        'note' => $t['note'],
                        'extra' => $t['extra_names'], // simpan nama extra, bukan id
                        'discount' => $t['product']->discount,
                        'total_price' => $t['total_price'],
                        'created_at' => now(),
                        'updated_at' => now(),
                    ];
                }

                // insert items batch
                Item::insert($itemsToInsert);

                // aggregate pengurangan stok per product id
                $decrements = [];
                foreach ($itemsTemp as $t) {
                    $pid = $t['product']->id;
                    $decrements[$pid] = ($decrements[$pid] ?? 0) + $t['quantity'];
                }

                // lakukan decrement atomic per product (dalam transaction dan sudah lockForUpdate)
                foreach ($decrements as $pid => $qty) {
                    // gunakan DB::table->decrement agar tidak load model ulang
                    DB::table('products')->where('id', $pid)->decrement('stock', $qty);

                    // update flag is_stock_available jika mencapai min_stock
                    $prod = $products->get($pid);
                    $remaining = $prod->stock - $qty; // karena kita tahu awalnya prod->stock
                    if ($remaining <= $prod->min_stock) {
                        DB::table('products')->where('id', $pid)->update(['is_stock_available' => 1]);
                    }
                }
                // Tambahkan biaya layanan & pajak ke itemsForMidtrans agar konsisten dengan subtotal
                if ($serviceFee > 0) {
                    $itemsForMidtrans[] = [
                        'id' => 'SERVICE_FEE',
                        'price' => $serviceFee,
                        'quantity' => 1,
                        'name' => 'Biaya Layanan',
                    ];
                }

                if ($taxAmount > 0) {
                    $itemsForMidtrans[] = [
                        'id' => 'TAX',
                        'price' => $taxAmount,
                        'quantity' => 1,
                        'name' => 'Pajak Transaksi',
                    ];
                }
                // buat Payment record (midtrans token akan di-generate setelah commit)
                Payment::create([
                    'transaction_id' => $transaction->id,
                    'midtrans_transaction_id' => null,
                    'payment_method' => 'transfer',
                ]);

                // kembalikan data yang diperlukan untuk generate Snap token setelah commit
                return [
                    'transaction_id' => $transaction->id,
                    'itemsForMidtrans' => $itemsForMidtrans,
                    'subtotal' => $subtotalWithFeeAndTax,
                ];
            }); // end DB::transaction

            // setelah commit, generate Snap token (eksternal call) — tidak memegang DB lock
            Config::$serverKey = config('services.midtrans.server_key');
            Config::$isProduction = config('services.midtrans.is_production');
            Config::$isSanitized = true;
            Config::$is3ds = true;

            $enabledPayments = ["bank_transfer", "gopay", "shopeepay", "qris", "ovo", "dana"];

            $paymentPayload = [
                "transaction_details" => [
                    "order_id" => $txResult['transaction_id'],
                    "gross_amount" => $txResult['subtotal'],
                ],
                "customer_details" => [
                    "first_name" => $request->nama_pelanggan,
                ],
                "item_details" => $txResult['itemsForMidtrans'],
                "enabled_payments" => $enabledPayments,
                "callbacks" => [
                    "finish" => route('midtrans.callback'),
                ],
            ];

            $snapToken = Snap::getSnapToken($paymentPayload);

            return response()->json([
                'transaction_id' => $txResult['transaction_id'],
                'snapToken' => $snapToken,
            ], 201);
        } catch (\Exception $e) {
            // rollback otomatis kalau exception; berikan pesan yang jelas
            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage(),
            ], 400);
        }
    }

    public function midtransCallback(Request $request)
    {
        $orderId = $request->order_id;
        $statusCode = $request->status_code;
        $grossAmount = $request->gross_amount;
        $serverSignature = $request->signature_key;

        if (!$orderId) {
            return response()->noContent();
        }

        // VALIDASI SIGNATURE KEY
        $midtransServerKey = config('services.midtrans.server_key');
        $calculatedSignature = hash('sha512', $orderId . $statusCode . $grossAmount . $midtransServerKey);

        if ($serverSignature !== $calculatedSignature) {
            Log::warning("Midtrans signature mismatch for order {$orderId}");
            return response()->noContent();
        }

        $transaction = Transaction::find($orderId);
        $payment = Payment::where('transaction_id', $orderId)->first();

        if (!$transaction || !$payment) {
            // sudah terhapus atau tidak ada → nothing to do
            return response()->noContent();
        }

        $transactionStatus = $request->transaction_status ?? null;
        $fraudStatus = $request->fraud_status ?? null;

        // pending => set pending
        if ($transactionStatus === 'pending') {
            $payment->update(['payment_status' => 'pending']);
            return response()->noContent();
        }

        // sukses pembayaran
        if ($transactionStatus === 'settlement' || ($transactionStatus === 'capture' && $fraudStatus === 'accept')) {
            // idempotency: jika sudah 'paid' maka no-op
            if ($payment->payment_status !== 'paid') {
                $payment->update([
                    'midtrans_transaction_id' => $request->transaction_id ?? null,
                    'payment_status' => 'paid',
                ]);

                // notifikasi (sesuai implementasi Anda)
                Notification::create([
                    'nama_pelanggan' => $transaction->nama_pelanggan,
                    'message' => 'Transaksi baru atas nama ' . $transaction->nama_pelanggan,
                ]);

                // Memicu trigger real-time websocket
                event(new \App\Events\PaymentSuccess($transaction->id, $transaction->nama_pelanggan));
            }

            $response = Http::asForm()->post('https://api.pushover.net/1/messages.json', [
                'token'   => env('PUSHOVER_TOKEN'),
                'user'    => env('PUSHOVER_USER'),
                'title'   => 'Transaksi Baru 🚀',
                'message' => 'Transaksi atas nama ' . $transaction->nama_pelanggan . ' telah berhasil dibayar.',
            ]);

            return response()->noContent();
        }

        // kondisi gagal / cancel / expired / deny -> hapus payment + transaction + items (dan restore stok jika memungkinkan)
        if (in_array($transactionStatus, ['expire', 'cancel', 'failure', 'deny'])) {
            DB::transaction(function () use ($orderId, $transaction, $payment) {
                $items = Item::where('transaction_id', $orderId)->get();

                foreach ($items as $it) {
                    if ($it->product_id) {
                        DB::table('products')->where('id', $it->product_id)->increment('stock', $it->quantity);

                        // cek stok terbaru & update is_stock_available
                        $fresh = DB::table('products')
                            ->where('id', $it->product_id)
                            ->select('stock', 'min_stock')
                            ->first();

                        if ($fresh && $fresh->stock > $fresh->min_stock) {
                            DB::table('products')->where('id', $it->product_id)->update(['is_stock_available' => 0]);
                        }
                    }
                }

                Item::where('transaction_id', $orderId)->delete();
                if ($payment) $payment->delete();
                $transaction->delete();
            });

            return response()->noContent();
        }


        return response()->noContent();
    }


    public function cancelOrder($transactionId): void
    {
        $transaction = Transaction::find($transactionId);
        $payment = Payment::where('transaction_id', $transactionId)->first();

        if (!$transaction || !$payment) {
            return;
        }

        if ($payment->payment_status === 'success') {
            return;
        }

        DB::transaction(function () use ($transaction, $payment) {
            $transaction->delete();
            $payment->delete();
        });
    }

    public function midtransFinish(){
        return Inertia::render('Landing/Finish');
    }

    public function history($transactionId)
    {
        $transaction = Transaction::with('items', 'payment')->findOrFail($transactionId);

        return Inertia::render('Landing/OrderHistory', [
            'transaction' => $transaction,
        ]);
    }

    public function sendBeamsNotification($userId, $message)
    {
        $beamsClient = new PushNotifications([
            "instanceId" => config('services.beams.instance_id'),
            "secretKey" => config('services.beams.secret_key'),
        ]);

        $publishResponse = $beamsClient->publishToUsers(
            [$userId], // pastikan userId sudah terdaftar di beams
            [
                "web" => [
                    "notification" => [
                        "title" => "Transaksi Baru",
                        "body" => $message,
                        "deep_link" => url('/order-history'),
                    ],
                ],
            ]
        );

        return $publishResponse;
    }
}
