<?php

namespace App\Helpers;

use Illuminate\Support\Facades\Http;

class OneSignalService
{
    public static function send($title, $message, $url = null)
    {
        return Http::withHeaders([
            'Authorization' => 'Basic ' . config('services.onesignal.rest_api_key'),
            'Content-Type' => 'application/json',
        ])->post('https://onesignal.com/api/v1/notifications', [
            'app_id' => config('services.onesignal.app_id'),
            'included_segments' => ['Subscribed Users'], 
            'headings' => ['en' => $title],
            'contents' => ['en' => $message],
            'url' => $url ?? url('/'),
        ]);
    }
}
