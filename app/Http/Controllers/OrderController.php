<?php

namespace App\Http\Controllers;

use App\Events\PaymentSuccess;
use App\Models\Notification;
use App\Models\Payment;
use App\Models\Product;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Midtrans\Config;
use Midtrans\Snap;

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
            'metode_pembayaran' => 'required|string',
            'jenis_pesanan' => 'required|string|in:takeaway,dinein',
            'items' => 'required|array',
            'items.*.id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.note' => 'nullable|string',
        ]);

        $items = [];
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

            $items[] = [
                'name' => $product->name,
                'image' => $product->image,
                'kategori' => optional($product->category)->category_name ?? '-',
                'quantity' => $item['quantity'],
                'price' => $product->price,
                'note' => $item['note'] ?? '',
                'discount' => $product->discount,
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
            'metode_pembayaran' => $request->metode_pembayaran,
            'jenis_pesanan' => $request->jenis_pesanan,
            'subtotal' => $subtotal,
        ]);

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
                // "phone" => $request->phone,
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
            'payment_method' => $request->metode_pembayaran,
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
            return response()->json(['message' => 'Invalid request, no order_id found'], 400);
        }

        // **VALIDASI SIGNATURE KEY**
        $midtransServerKey = config('services.midtrans.server_key');
        $calculatedSignature = hash('sha512', $orderId . $statusCode . $grossAmount . $midtransServerKey);

        if ($serverSignature !== $calculatedSignature) {
            return response()->json(['message' => 'Error'], 403);
        }

        $transaction = Transaction::where('id', $orderId)->first();
        $payment = Payment::where('transaction_id', $orderId)->first();

        if (!$transaction || !$payment) {

            return response()->json(['message' => 'Transaction or Payment not found'], 404);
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


            broadcast(new PaymentSuccess($transaction->id, $transaction->nama_pelanggan));

            Notification::create([
                'nama_pelanggan' => $transaction->nama_pelanggan
            ]);

            return response()->noContent();
        }

        if (in_array($transactionStatus, ['expire', 'cancel', 'failure', 'deny'])) {
            $transaction->delete();
            $payment->delete();
            return response()->noContent();
        }

        return response()->json(['message' => 'Unhandled transaction status'], 400);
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
}
