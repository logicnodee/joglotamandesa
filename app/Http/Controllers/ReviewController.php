<?php

namespace App\Http\Controllers;

use App\Models\Item;
use App\Models\Payment;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReviewController extends Controller
{
    public function transactions()
    {
        $payments = Payment::where('payment_status', 'selesai')->with('transaction.items')
            ->orderBy('updated_at', 'desc')
            ->get();

        return Inertia::render('Dashboard/Review/Transaction', [
            'payments' => $payments,
        ]);
    }

    public function products(Request $request)
    {
        
        $filter = $request->input('filter', 'all');
        $start = $request->input('start_date');
        $end = $request->input('end_date');

        $items = Item::with(['transaction.payment'])
            ->whereHas('transaction.payment', fn($q) => $q->where('payment_status', 'selesai'))
            ->get();

        if ($start && $end) {
            $startDate = Carbon::parse($start)->startOfDay();
            $endDate = Carbon::parse($end)->endOfDay();

            $items = $items->filter(fn($item) => $item->transaction->created_at >= $startDate && $item->transaction->created_at <= $endDate);
        } else {
            $items = match ($filter) {
                'day' => $items->filter(fn($i) => $i->transaction->created_at->isToday()),
                'week' => $items->filter(fn($i) => $i->transaction->created_at->isCurrentWeek()),
                'month' => $items->filter(fn($i) => $i->transaction->created_at->isCurrentMonth()),
                'year' => $items->filter(fn($i) => $i->transaction->created_at->isCurrentYear()),
                default => $items,
            };
        }

        $produkTerjual = $items->groupBy('name')->map(function ($group) {
            return [
                'nama' => $group->first()->name,
                'jumlah_terjual' => $group->sum('quantity'),
                'total_pendapatan' => $group->sum('total_price'),
            ];
        })->values()->sortByDesc('jumlah_terjual')->all();

        $produkTerlaris = collect($produkTerjual)->sortByDesc('jumlah_terjual')->first();
        $produkTersedikit = collect($produkTerjual)->sortBy('jumlah_terjual')->first();

        $kategori = $items->groupBy(fn($item) => $item->kategori ?? 'Tanpa Kategori')->map(function ($group) {
            return [
                'kategori' => $group->first()->kategori ?? 'Tanpa Kategori',
                'jumlah_terjual' => $group->sum('quantity'),
            ];
        })->values();

        $kategoriTerbanyak = $kategori->sortByDesc('jumlah_terjual')->first();
        $kategoriTersedikit = $kategori->sortBy('jumlah_terjual')->first();

        // Tren Penjualan
        $trend = $items->groupBy(function ($item) use ($filter, $start, $end) {
            $date = $item->transaction->created_at;

            if ($start && $end) {
                return $date->format('Y-m-d');
            }

            return match ($filter) {
                'day' => $date->format('H:00'),
                'week' => $date->format('l'),
                'month' => $date->format('d M'),
                'year' => $date->format('F'),
                default => $date->format('Y-m-d'),
            };
        })->map(function ($group) {
            return [
                'label' => $group->first()->transaction->created_at->format('Y-m-d'),
                'jumlah_terjual' => $group->sum('quantity'),
                'total_pendapatan' => $group->sum('total_price'),
            ];
        })->values()->sortBy('label')->values();

        return Inertia::render('Dashboard/Review/Product', [
            'produkTerjual' => array_values($produkTerjual),
            'produkTerlaris' => $produkTerlaris,
            'produkTersedikit' => $produkTersedikit,
            'kategoriTerbanyak' => $kategoriTerbanyak,
            'kategoriTersedikit' => $kategoriTersedikit,
            'trenPenjualan' => $trend,
            'filter' => $filter,
            'start_date' => $start,
            'end_date' => $end,
        ]);
    }
}
