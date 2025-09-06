<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\NotificationController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\UserController;
use App\Http\Middleware\AdminMiddleware;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/denied', function () {
    if (!session()->pull('access_denied')) {
        abort(403, 'Forbidden');
    }
    return Inertia::render('Landing/Aborted');
})->name('denied');



Route::middleware('guest')->group(function () {
    Route::get('/login', function () {
        return Inertia::render('Auth/Login', [
            'canLogin' => Route::has('login')
        ]);
    })->name('login');


    Route::get('/', function () {
        return Inertia::render('Landing/Index');
    })->name('index');





    Route::post('/menu/store', [TransactionController::class, 'addNewClientTransaction'])->name('menues.store')->middleware('throttle:5,1');
    Route::get('/menu', [TransactionController::class, 'show'])->name('menues');
    Route::post('/midtrans/callback', [OrderController::class, 'midtransCallback'])->name('midtrans.callback');
    Route::post('/api/orders', [OrderController::class, 'store'])->name('api.checkout')->middleware('throttle:5,1');
    Route::post('/orders/{transaction}/cancel', [OrderController::class, 'cancelOrder']);

    Route::get('/order-history/{transaction}', [OrderController::class, 'history'])->name('order.history');
});


Route::middleware('auth', 'web')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::middleware([AdminMiddleware::class])->group(function () {
        Route::get('/dashboard/users', [UserController::class, 'index'])->name('dashboard.users');
        Route::get('/dashboard/users/add', [UserController::class, 'add'])->name('dashboard.users.add');
        Route::post('/dashboard/users/store', [UserController::class, 'store'])->name('dashboard.users.store');

        Route::get('/dashboard/users/edit/{user}', [UserController::class, 'edit'])->name('dashboard.users.edit');
        Route::patch('/dashboard/users/edit/{user}', [UserController::class, 'update'])->name('dashboard.users.update');

        Route::post('/dashboard/users/bulk-delete', [UserController::class, 'bulkDelete'])->name('dashboard.users.bulkDelete');
        Route::delete('/dashboard/users/{user}', [UserController::class, 'destroy'])->name('dashboard.users.destroy');
    });


    Route::get('/api/notifications', [NotificationController::class, 'index']);
    Route::post('/api/notifications/read-all', [NotificationController::class, 'markAllAsRead']);



    Route::get('/dashboard/categories', [CategoryController::class, 'index'])->name('dashboard.categories');
    Route::get('/dashboard/categories/add', [CategoryController::class, 'add'])->name('dashboard.categories.add');
    Route::post('/dashboard/categories/store', [CategoryController::class, 'store'])->name('dashboard.categories.store');
    Route::get('/dashboard/categories/edit/{category}', [CategoryController::class, 'edit'])->name('dashboard.categories.edit');
    Route::patch('/dashboard/categories/update/{category}', [CategoryController::class, 'update'])->name('dashboard.categories.update');
    Route::post('/dashboard/categories/bulk-delete', [CategoryController::class, 'bulkDelete'])->name('dashboard.categories.bulkDelete');
    Route::delete('/dashboard/categories/{category}', [CategoryController::class, 'destroy'])->name('dashboard.categories.destroy');


    // products
    Route::get('/dashboard/products', [ProductController::class, 'index'])->name('dashboard.products');
    Route::get('/dashboard/products/add', [ProductController::class, 'add'])->name('dashboard.products.add');
    Route::post('/dashboard/products/store', [ProductController::class, 'store'])->name('dashboard.products.store');
    Route::get('/dashboard/products/edit/{product}', [ProductController::class, 'edit'])->name('dashboard.products.edit');
    Route::post('/dashboard/products/update/{product}', [ProductController::class, 'update'])->name('dashboard.products.update');
    Route::post('/dashboard/products/bulk-delete', [ProductController::class, 'bulkDelete'])->name('dashboard.products.bulkDelete');
    Route::delete('/dashboard/products/{product}', [ProductController::class, 'destroy'])->name('dashboard.products.destroy');
    // Route::get('/api/products/data', [ProductController::class, 'fetchProducts']);

    Route::prefix('api/products')->name('api.products.')->group(function () {
        Route::get('/data', [ProductController::class, 'fetchProducts'])->name('data');
        Route::patch('/{id}', [ProductController::class, 'updateStock'])->name('update');
        Route::post('/bulk-update-stock', [ProductController::class, 'bulkUpdateStock'])->name('bulkUpdateStock');
        Route::post('/bulk-toggle-availability', [ProductController::class, 'bulkToggleAvailability'])->name('bulkToggleAvailability');
    });




    Route::get('/dashboard/transactions', [TransactionController::class, 'index'])->name('dashboard.transactions');
    // Route::get('/dashboard/transactions/create', [TransactionController::class, 'add'])->name('dashboard.transactions.add');
    // Route::post('/dashboard/transactions/store', [TransactionController::class, 'store'])->name('dashboard.transactions.store');
    
    Route::post('/dashboard/transactions/{payment}/update/processed', [TransactionController::class, 'updateToProcessed'])->name('dashboard.transactions.update.process');
    Route::post('/dashboard/transactions/{payment}/update/finish', [TransactionController::class, 'updateToSelesai'])->name('dashboard.transactions.update.finish');
    Route::post('/dashboard/transactions/{payment}/update/cancelled', [TransactionController::class, 'updateToDibatalkan'])->name('dashboard.transactions.update.cancel');


    Route::get('/dashboard/review/transactions', [ReviewController::class, 'transactions'])->name('dashboard.reviews.transaction');
    Route::get('/dashboard/review/products', [ReviewController::class, 'products'])->name('dashboard.reviews.product');



    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});





Route::fallback(function () {
    return redirect()->route('index');
});

require __DIR__ . '/auth.php';
