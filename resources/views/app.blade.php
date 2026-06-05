<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">

        <title inertia>{{ config('app.name', 'Joglo Taman Desa') }}</title>

        <meta property="og:title" content="{{ config('app.name', 'Joglo Taman Desa') }}" />
<meta property="og:description" content="Digital Solution For Point Of Sales" />
<meta property="og:url" content="{{ url('/') }}" />
<meta property="og:type" content="website" />
<meta property="og:image" content="{{ env('VITE_APP_LOGO', '/assets/cinamon-logo.png') }}" />

<link rel="icon" type="image/png" href="{{ env('VITE_APP_LOGO', '/assets/cinamon-logo.png') }}">

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class=" antialiased">
        @inertia

        <script type="text/javascript" src="{{ config('services.midtrans.is_production') ? 'https://app.midtrans.com/snap/snap.js' : 'https://app.sandbox.midtrans.com/snap/snap.js' }}" data-client-key="{{ config('services.midtrans.client_key') }}"></script>
{{-- @auth
@if (in_array(auth()->user()->role, ['admin', 'staff']))
    <script src="https://js.pusher.com/beams/1.0/push-notifications-cdn.js"></script>
    <script>
      (function () {
        if (!('serviceWorker' in navigator)) {
          console.warn('Service Worker tidak didukung browser ini');
          return;
        }

        const role = @json(auth()->user()->role);

        // 1) Registrasi SW (harus di root scope '/')
        navigator.serviceWorker.register('/service-worker.js', { scope: '/' })
          .then(function (registration) {
            // 2) Pass registrasi SW ke Beams
            const beamsClient = new PusherPushNotifications.Client({
              instanceId: '{{ config('services.beams.instance_id') }}',
              serviceWorkerRegistration: registration,
            });

            // 3) Start + subscribe interest sesuai role
            return beamsClient.start()
              .then(() => beamsClient.addDeviceInterest('role.' + role))
              .then(async () => {
                // Diagnostik: cek status registrasi (berguna di mobile)
                const state = await beamsClient.getRegistrationState?.();
                console.log('Beams siap. State:', state);
              });
          })
          .catch(function (err) {
            console.error('Gagal inisialisasi Beams:', err);
          });
      })();
    </script>


<script src="https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js" defer></script>
<script>
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  OneSignalDeferred.push(async function(OneSignal) {
    await OneSignal.init({
      appId: "93e65bc0-e73f-496b-b48d-5282807fd9ee",
      safari_web_id: "web.onesignal.auto.0f5ba526-5606-4a7b-90fa-69fc66b30a70",
      notifyButton: {
        enable: true,
      },
    });
  });
</script>
@endif
@endauth --}}



    </body>
</html>
