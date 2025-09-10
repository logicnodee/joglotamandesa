<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        
        $payments = Payment::with('transaction.items')->where('payment_status', 'selesai')->get();

        return Inertia::render('Dashboard/Index', [
            'payments' => $payments,
            'dates' => [
                'today' => now()->toDateString(),
                'start_of_week' => now()->startOfWeek()->toDateString(),
                'start_of_month' => now()->startOfMonth()->toDateString(),
                'start_of_year' => now()->startOfYear()->toDateString(),
            ],
        ]);
    }
}
