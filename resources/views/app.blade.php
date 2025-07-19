<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">

        <title inertia>{{ config('app.name', 'Coffee') }}</title>

        <meta property="og:title" content="Point of Sales - Nexiro " />
<meta property="og:description" content="Digital Solution For Point Of Sales" />
<meta property="og:url" content="https://coffee.nexiro.tech" />
<meta property="og:type" content="website" />
<meta property="og:image" content="https://coffee.nexiro.tech/image.JPG" />
<meta property="og:image:type" content="image/JPG" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />

        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="manifest" href="/site.webmanifest">

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia

        <script type="text/javascript" src="https://app.sandbox.midtrans.com/snap/snap.js" data-client-key="SB-Mid-client-W54RCRX52yya0oBf"></script>
@auth
    @if (in_array(auth()->user()->role, ['admin', 'staff']))
        <script src="https://js.pusher.com/beams/1.0/push-notifications-cdn.js"></script>
        <script>
            const beamsClient = new PusherPushNotifications.Client({
                instanceId: '{{ config('services.beams.instance_id') }}',
            });

            beamsClient.start()
                .then(() => {
                    const role = '{{ auth()->user()->role }}';
                    return beamsClient.addDeviceInterest('role.' + role);
                })
                .catch([]);
        </script>
    @endif
@endauth


    </body>
</html>
