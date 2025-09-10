<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SettingController extends Controller
{
     public function setting()
    {
        return Inertia::render('Dashboard/Setting/Edit', [
            'config' => Setting::latest()->first()
        ]);
    }

    public function update(Request $request, $id)
    {
        $validated = $request->validate([
            'biaya_layanan' => 'required|numeric|min:0',
            'pajak_transaksi' => 'required|numeric|min:0',
            // 'no_telepon'  => 'required|string|min:0|max:100',
            // 'open_time'  => 'required|string|min:0|max:100',
            // 'close_time'  => 'required|string|min:0|max:100',
            // 'whatsapp_reservasi'  => 'required|string|min:0|max:255',
        ]);

        $setting = Setting::findOrFail($id);

        $setting->update([
            'biaya_layanan'  => $validated['biaya_layanan'],
            'pajak_transaksi'  => $validated['pajak_transaksi'],
            // 'no_telepon'  => $validated['no_telepon'],
            // 'open_time'  => $validated['open_time'],
            // 'close_time'  => $validated['close_time'],
            // 'whatsapp_reservasi'  => $validated['whatsapp_reservasi'],
        ]);

        return redirect()
            ->route('dashboard.settings')
            ->with('success', 'Data berhasil diperbarui!');
    }
}
