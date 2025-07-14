<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <title>@yield('title', 'Error')</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">

    {{-- Google Font --}}
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap" rel="stylesheet">

    
</head>
<body class="bg-[#f8fafc] font-inter overflow-hidden">
    <div class="w-full h-screen flex flex-col items-center justify-center">
        <h1 class="md:text-[10rem] text-[7rem] font-medium text-blue-700 -mb-5">@yield('code', 'Oops!')</h1>
        <h2 class="text-base font-bold text-black">@yield('message', 'Something went wrong.')</h2>
        <p class="text-xs font-normal md:max-w-auto max-w-[300px] text-center text-black mb-5">Please try again later or contact support if the problem persists.</p>
        <a href="{{ url('/') }}" class="text-sm font-bold text-white px-7 py-2.5 bg-blue-700 rounded-md">← Back to Home</a>
    </div>
</body>
</html>
