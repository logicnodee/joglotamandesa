<?php
namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Queue\SerializesModels;

class PaymentSuccess implements ShouldBroadcastNow
{
    use SerializesModels;

    public $transactionId;
    public $nama_pelanggan;
    public $message;

    public function __construct($transactionId, $nama_pelanggan)
    {
        $this->transactionId = $transactionId;
        $this->nama_pelanggan = $nama_pelanggan;
        $this->message = "Transaksi baru atas nama {$nama_pelanggan}!";
    }

    public function broadcastOn(): Channel
    {
        return new Channel('payment-channel');
    }

    public function broadcastAs()
    {
        return 'payment-success';
    }
}

