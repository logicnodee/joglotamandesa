<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class CategoryController extends Controller
{
    public function index()
    {
        $auth = Auth::user();
        if (!$auth) {
            return redirect()->route('login');
        }


        return Inertia::render('Dashboard/Category/Index', [
            "categories" => Category::all()
        ]);
    }

    public function add()
    {
        $auth = Auth::user();
        if (!$auth) {
            return redirect()->route('login');
        }


        return Inertia::render('Dashboard/Category/Add', [
            'categories' => Category::all()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'category_name' => 'required|string|max:255|unique:categories'
        ]);

        Category::create([
            'category_name' => $validated['category_name']
        ]);

        return redirect()->route('dashboard.categories.add')->with('success', 'Kategori Produk berhasil ditambahkan!');
    }

    public function edit(Request $request, Category $category)
{
    $auth = Auth::user();
    if (!$auth) {
        return redirect()->route('login');
    }

    return Inertia::render('Dashboard/Category/Edit', [
        // 'auth' => $auth,
        'category' => $category,
    ]);
}

    public function update(Request $request, Category $category)
    {
        $validated = $request->validate([
            'category_name' => 'required|string|max:255|unique:categories,category_name,' . $category->id
        ]);

        $category->update($validated);

        return redirect()->route('dashboard.categories');
    }



    public function bulkDelete(Request $request)
{
    $request->validate([
        'ids' => 'required|array',
        'ids.*' => 'exists:categories,id',
    ]);

    $idsToDelete = array_filter($request->ids);

    // Ambil semua produk yang berkaitan dengan kategori yang akan dihapus
    $products = Product::whereIn('category_id', $idsToDelete)->get();

    foreach ($products as $product) {
        // Hapus gambar dari storage jika ada
        if ($product->image && Storage::disk('public')->exists($product->image)) {
            Storage::disk('public')->delete($product->image);
        }

        $product->delete();
    }

    // Hapus kategorinya
    Category::whereIn('id', $idsToDelete)->delete();

    return redirect()->route('dashboard.categories')->with('success', 'Berhasil menghapus data yang dipilih.');
}

    public function destroy(Category $category)
{
    // Ambil produk terkait
    $products = Product::where('category_id', $category->id)->get();

    foreach ($products as $product) {
        // Hapus file gambar jika ada
        if ($product->image && Storage::disk('public')->exists($product->image)) {
            Storage::disk('public')->delete($product->image);
        }

        $product->delete();
    }

    // Hapus kategori
    $category->delete();

    return redirect()->route('dashboard.categories')->with('success', 'Kategori Produk berhasil dihapus.');
}

}
