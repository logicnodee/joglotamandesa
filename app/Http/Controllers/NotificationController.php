<?php

namespace App\Http\Controllers;

use App\Models\Notification;

class NotificationController extends Controller
{
    public function index()
    {
        return Notification::latest()->take(40)->get();
    }



    // public function markAllAsRead()
    // {
    //     $user = Auth::user();

    //     $user->notifications()->wherePivot('read_at', null)->update([
    //         'notification_users.read_at' => now(),
    //     ]);

    //     return;
    // }
}
