<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Illuminate\Support\Str;
use Intervention\Image\Laravel\Facades\Image;
use Intervention\Image\Encoders\WebpEncoder;


class ProductController extends Controller
{
    public function index()
    {
        $auth = Auth::user();
        if (!$auth) {
            return redirect()->route('login');
        }

        $products = Product::with('category')->get(); // mengambil relasi kategori

        return Inertia::render('Dashboard/Product/Index', [
            'products' => $products,
        ]);
    }

    public function add()
    {
        $auth = Auth::user();
        if (!$auth) {
            return redirect()->route('login');
        }

        return Inertia::render('Dashboard/Product/Add', [
            'categories' => Category::all(),
            'products' => Product::all()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:products',
            'image' => 'required|image|mimetypes:image/jpeg,image/png,image/jpg,image/webp|max:10000',
            'price' => 'required|numeric|min:0',
            'discount' => 'nullable|numeric|min:0',
            'is_stock_available' => 'required|boolean',
            'is_serving_temperature_on' => 'required|boolean',
            'category_id' => 'required|uuid|exists:categories,id',
        ]);

        $is_stock_available = $request->is_stock_available ? 1 : 0;
        $is_serving_temperature_on = $request->is_serving_temperature_on == 1 ? 1 : 0;

        // Proses gambar ke format .webp
        $image = $request->file('image');
        $filename = Str::uuid() . '.webp';
        $path = 'products/' . $filename;

            $encodedImage = Image::read($request->file('image'))
                ->resize(500, 500, fn($constraint) => $constraint->aspectRatio()) // Resize max 800x800 px
                ->encode(new WebpEncoder(quality: 50));

        Storage::disk('public')->put($path, $encodedImage->toString());

        // Hitung harga total
        $total_price = $request->discount > 0
            ? $request->price - ($request->price * ($request->discount / 100))
            : $request->price;

        Product::create([
            'id' => Str::uuid(),
            'name' => $validated['name'],
            'image' => $path,
            'price' => $validated['price'],
            'total_price' => $total_price,
            'discount' => $validated['discount'] ?? 0,
            'is_stock_available' => $is_stock_available,
            'is_serving_temperature_on' => $is_serving_temperature_on,
            'category_id' => $validated['category_id'],
        ]);

        return redirect()->route('dashboard.products')->with('success', 'Produk berhasil ditambahkan!');
    }

    public function edit(Request $request, Product $product)
    {
        $auth = Auth::user();
        if (!$auth) {
            return redirect()->route('login');
        }

        return Inertia::render('Dashboard/Product/Edit', [
            'product' => $product,
            'categories' => Category::all()
        ]);
    }


    public function update(Request $request, $id)
    {
        $request->validate([
            'product_id' => 'required',
            'name' => 'required|string|max:255|unique:products,name,' . $id,
            'image' => 'nullable|file|mimetypes:image/jpeg,image/png,image/jpg,image/heic,image/webp|max:10000',
            'price' => 'required|numeric|min:0',
            'discount' => 'nullable|numeric|min:0',
            'is_serving_temperature_on' => 'nullable|boolean',
            'is_stock_available' => 'nullable|boolean',
            'category_id' => 'required|uuid|exists:categories,id',
        ]);

        $product = Product::find($id);
        if (!$product) {
            return redirect()->route('dashboard.products')->with('error', 'Produk tidak ditemukan');
        }

        if ($request->hasFile('image')) {
            if ($product->image && Storage::disk('public')->exists($product->image)) {
                Storage::disk('public')->delete($product->image);
            }

            $newFileName = Str::uuid() . '.webp';
            $path = 'products/' . $newFileName;

            // Resize + Encode WebP Quality 50
            $encodedImage = Image::read($request->file('image'))
                ->resize(500, 500, fn($constraint) => $constraint->aspectRatio()) // Resize max 800x800 px
                ->encode(new WebpEncoder(quality: 50));

            Storage::disk('public')->put($path, $encodedImage->toString());
            $product->image = $path;
        }

        $product->name = $request->name;
        $product->price = $request->price;
        $product->discount = $request->discount ?? 0;

        $product->total_price = $product->discount > 0
            ? $product->price - ($product->price * ($product->discount / 100))
            : $product->price;

        $product->is_stock_available = $request->is_stock_available ? 1 : 0;
        $product->is_serving_temperature_on = $request->is_serving_temperature_on ? 1 : 0;
        $product->category_id = $request->category_id;

        $product->save();

        return redirect()->route('dashboard.products')->with('success', 'Produk berhasil diperbarui!');
    }



    public function bulkDelete(Request $request)
    {
        $request->validate([
            'ids' => 'required|array',
            'ids.*' => 'exists:products,id',
        ]);

        $idsToDelete = array_filter($request->ids);

        $products = Product::whereIn('id', $idsToDelete)->get();

        // foreach ($products as $product) {
        //     if ($product->image && Storage::disk('public')->exists($product->image)) {
        //         Storage::disk('public')->delete($product->image);
        //     }

        //     $product->delete();
        // }

        return redirect()->route('dashboard.products')->with('success', 'Berhasil menghapus data yang dipilih.');
    }

    public function destroy(Product $product)
    {
        // if ($product->image && Storage::disk('public')->exists($product->image)) {
        //     Storage::disk('public')->delete($product->image);
        // }

        $product->delete();

        return redirect()->route('dashboard.products')->with('success', 'Produk berhasil dihapus.');
    }
}
