<?php

namespace App\Http\Controllers;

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

        $transactions = Transaction::with('items')->where('status', 'sudah dibayar')->get();

        return Inertia::render('Dashboard/Index', [
            'transactions' => $transactions,
            'dates' => [
                'today' => now()->toDateString(),
                'start_of_week' => now()->startOfWeek()->toDateString(),
                'start_of_month' => now()->startOfMonth()->toDateString(),
                'start_of_year' => now()->startOfYear()->toDateString(),
            ],
        ]);
    }
}
