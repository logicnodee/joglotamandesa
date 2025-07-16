<?php

namespace App\Http\Controllers;

use App\Models\Payment;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $auth = Auth::user();

        if (!$auth) {
            return redirect()->route('login');
        }

        $payments = Payment::with('transaction.items')->where('payment_status', 'success')->get();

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
