<?php

namespace App\Http\Controllers;

use App\Events\PaymentSuccess;
use App\Helpers\OneSignalService;
use App\Models\Item;
use App\Models\Notification;
use App\Models\Payment;
use App\Models\Product;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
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
            'items' => 'required|array',
            'items.*.id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.note' => 'nullable|string',
        ]);

        $itemsTemp = [];
        $itemsForMidtrans = [];
        $subtotal = 0;

        foreach ($request->items as $item) {
            $product = Product::with('category')->findOrFail($item['id']);

            if ($product->is_stock_available == 1) {
                return response()->json([
                    'status' => 'error',
                    'message' => "Menu {$product->name} tidak tersedia saat ini.",
                ], 400);
            }

            $total_price = $product->total_price ?? $product->price;
            $total = $total_price * $item['quantity'];

            $itemsTemp[] = [
                'product' => $product,
                'quantity' => $item['quantity'],
                'note' => $item['note'] ?? '',
                'total_price' => $total,
            ];

            $subtotal += $total;

            $itemsForMidtrans[] = [
                'id' => $product->id,
                'price' => $total_price,
                'quantity' => $item['quantity'],
                'name' => $product->name,
            ];
        }

        $transaction = Transaction::create([
            'nama_pelanggan' => $request->nama_pelanggan,
            'kode_transaksi' => 'TRX-' . strtoupper(Str::random(8)),
            'nomor_meja' => $request->nomor_meja,
            'metode_pembayaran' => 'transfer',
            'jenis_pesanan' => $request->jenis_pesanan,
            'subtotal' => $subtotal,
        ]);

        $items = [];

        foreach ($itemsTemp as $temp) {
            $items[] = [
                'id' => Str::uuid(),
                'transaction_id' => $transaction->id,
                'name' => $temp['product']->name,
                'image' => $temp['product']->image,
                'kategori' => optional($temp['product']->category)->category_name ?? '-',
                'quantity' => $temp['quantity'],
                'price' => $temp['product']->price,
                'note' => $temp['note'],
                'discount' => $temp['product']->discount,
                'total_price' => $temp['total_price'],
            ];
        }

        Item::insert($items);


        Config::$serverKey = config('services.midtrans.server_key');
        Config::$isProduction = config('services.midtrans.is_production');
        Config::$isSanitized = true;
        Config::$is3ds = true;

        $enabledPayments = ["bank_transfer", "gopay", "shopeepay", "qris", "ovo", "dana"];

        $payment = [
            "transaction_details" => [
                "order_id" => $transaction->id,
                "gross_amount" => $subtotal,
            ],
            "customer_details" => [
                "first_name" => $request->nama_pelanggan,
            ],
            "item_details" => $itemsForMidtrans,
            "enabled_payments" => $enabledPayments,
            "callbacks" => [
                "finish" => route('midtrans.callback'),
            ],
        ];

        $snapToken = Snap::getSnapToken($payment);
        Payment::create([
            'transaction_id' => $transaction->id,
            'midtrans_transaction_id' => null,
            'payment_method' => 'transfer',
        ]);

        return response()->json([
            'transaction_id' => $transaction->id,
            'snapToken' => $snapToken,
        ], 201);
    }


    public function midtransCallback(Request $request)
    {

        $orderId = $request->order_id;
        $statusCode = $request->status_code;
        $grossAmount = $request->gross_amount;
        $serverSignature = $request->signature_key;


        if (!$orderId) {
            return;
        }

        // **VALIDASI SIGNATURE KEY**
        $midtransServerKey = config('services.midtrans.server_key');
        $calculatedSignature = hash('sha512', $orderId . $statusCode . $grossAmount . $midtransServerKey);

        if ($serverSignature !== $calculatedSignature) {
            return;
        }

        $transaction = Transaction::where('id', $orderId)->first();
        $payment = Payment::where('transaction_id', $orderId)->first();

        if (!$transaction || !$payment) {

            return;
        }

        $transactionStatus = $request->transaction_status ?? null;
        $fraudStatus = $request->fraud_status ?? null;

        if ($transactionStatus === 'pending') {
            $payment->update(['payment_status' => 'pending']);
            return response()->noContent();
        }

        if ($transactionStatus === 'settlement' || ($transactionStatus === 'capture' && $fraudStatus === 'accept')) {

            $payment->update([
                'midtrans_transaction_id' => $request->transaction_id ?? null,
                'payment_status' => 'success',
            ]);

            $notification = Notification::create([
                'nama_pelanggan' => $transaction->nama_pelanggan,
                'message' => 'Transaksi baru atas nama ' . $transaction->nama_pelanggan,
            ]);

            // OneSignalService::send(
            //     "Transaksi Baru 🚀",
            //     "Pesanan dari {$transaction->nama_pelanggan}",
            //     url('/dashboard/transactions')
            // );

            // $beams = new PushNotifications([
            //     'instanceId' => config('services.beams.instance_id'),
            //     'secretKey' => config('services.beams.secret_key'),
            // ]);

            // $beams->publishToInterests(
            //     ['role.admin', 'role.staff'],
            //     [
            //         'web' => [
            //             'time_to_live' => 3600, // optional
            //             'notification' => [
            //                 'title' => 'Transaksi Baru',
            //                 'body'  => "Pesanan baru dari {$transaction->nama_pelanggan}",
            //                 'icon'  => asset('icons/icon-192x192.png'), // pastikan file ada
            //                 'deep_link' => url('/admin/transactions'),
            //             ],
            //             // 'data' => ['transaction_id' => $transaction->id], // jika perlu custom data
            //         ],
            //     ]
            // );


            broadcast(new PaymentSuccess($notification->id, $transaction->nama_pelanggan));
            return response()->noContent();
        }

        if (in_array($transactionStatus, ['expire', 'cancel', 'failure', 'deny'])) {
            $transaction->delete();
            $payment->delete();
            return response()->noContent();
        }

        return;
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
