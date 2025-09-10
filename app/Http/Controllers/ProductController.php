<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Illuminate\Support\Str;
use Intervention\Image\Laravel\Facades\Image;
use Intervention\Image\Encoders\WebpEncoder;


class ProductController extends Controller
{
    public function index()
    {

        return Inertia::render('Dashboard/Product/Index');
    }

    public function fetchProducts(Request $request)
    {
        $query = Product::with(['category', 'extras'])->orderBy('name', 'asc');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where('name', 'like', "%{$search}%");
        }

        $perPage = $request->get('per_page', 10);
        $products = $query->paginate($perPage);

        return response()->json($products);
    }

    /**
     * Update single product (stok, stok minimum, atau ketersediaan)
     */
    public function updateStock(Request $request, $id)
    {
        $request->validate([
            'stock' => 'nullable|integer|min:0',
            'min_stock' => 'nullable|integer|min:0',
            'is_stock_available' => 'nullable|boolean',
        ]);

        $product = Product::findOrFail($id);

        if ($request->has('stock')) {
            $product->stock = $request->stock;
        }
        if ($request->has('min_stock')) {
            $product->min_stock = $request->min_stock;
        }
        if ($request->has('is_stock_available')) {
            $product->is_stock_available = $request->is_stock_available == 1 ? 1 : 0;
        }

        $product->save();

        return response()->json([
            'message' => 'Produk berhasil diperbarui',
            'product' => $product,
        ]);
    }

    /**
     * Bulk update stok dan stok minimum
     */
    public function bulkUpdateStock(Request $request)
    {
        $request->validate([
            'ids' => 'required|array',
            'ids.*' => 'exists:products,id',
            'stock' => 'nullable|integer|min:0',
            'min_stock' => 'nullable|integer|min:0',
        ]);

        DB::transaction(function () use ($request) {
            $updates = [];
            if ($request->filled('stock')) {
                $updates['stock'] = $request->stock;
            }
            if ($request->filled('min_stock')) {
                $updates['min_stock'] = $request->min_stock;
            }

            Product::whereIn('id', $request->ids)->update($updates);
        });

        return response()->json(['message' => 'Bulk update stok berhasil']);
    }

    /**
     * Bulk aktifkan/nonaktifkan produk
     */
    public function bulkToggleAvailability(Request $request)
    {
        $request->validate([
            'ids' => 'required|array',
            'ids.*' => 'exists:products,id',
            'is_stock_available' => 'required|boolean',
        ]);

        Product::whereIn('id', $request->ids)->update([
            'is_stock_available' => $request->is_stock_available == 1 ? 1 : 0,
        ]);

        return response()->json(['message' => 'Ketersediaan produk berhasil diperbarui']);
    }




    public function add()
    {
        

        return Inertia::render('Dashboard/Product/Add', [
            'categories' => Category::all(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:products',
            'description' => 'nullable|string|max:255',
            'type' => 'required|in:food,beverage',
            'image' => 'nullable|mimetypes:image/jpeg,image/avif,image/png,image/heic,image/jpg,image/webp|max:10000',
            'price' => 'required|numeric|min:0',
            'discount' => 'nullable|numeric|min:0',
            'is_stock_available' => 'required|boolean',
            'stock' => 'required|numeric|min:0',
            'min_stock' => 'required|numeric|min:0',
            'is_serving_temperature_on' => 'required|boolean',
            'category_id' => 'required|uuid|exists:categories,id',
            'extras'           => 'nullable|array',
            'extras.*.name'       => 'required_with:extras|string|max:255',
            'extras.*.is_available'  => 'nullable', 
        ]);

        $is_stock_available = $request->is_stock_available == 1 ? 1 : 0;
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


        $product = Product::create([
            'id' => Str::uuid(),
            'name' => $validated['name'],
            'description' => $validated['description'],
            'type' => $validated['type'],
            'image' => $path,
            'price' => $validated['price'],
            'total_price' => $total_price,
            'discount' => $validated['discount'] ?? 0,
            'is_stock_available' => $is_stock_available,
            'stock' => $validated['stock'],
            'min_stock' => $validated['min_stock'],
            'is_serving_temperature_on' => $is_serving_temperature_on,
            'category_id' => $validated['category_id'],
        ]);

        if (!empty($validated['extras'])) {
            foreach ($validated['extras'] as $extra) {
                $product->extras()->create([
                    'id'        => Str::uuid(),
                    'name'      => $extra['name'],
                ]);
            }
        }

        return redirect()->route('dashboard.products')->with('success', 'Produk berhasil ditambahkan!');
    }

    public function edit(Request $request, Product $product)
    {
        $product->load('extras');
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
            'description' => 'nullable|string|max:255',
            'type' => 'required|in:food,beverage',
            'image' => 'nullable|mimetypes:image/jpeg,image/avif,image/png,image/heic,image/jpg,image/webp|max:10000',
            'price' => 'required|numeric|min:0',
            'discount' => 'nullable|numeric|min:0',
            'is_serving_temperature_on' => 'nullable|boolean',
            'stock' => 'required|numeric|min:0',
            'min_stock' => 'required|numeric|min:0',
            'is_stock_available' => 'nullable|boolean',
            'category_id' => 'required|uuid|exists:categories,id',
            'extras'           => 'nullable|array',
            'extras.*.id'         => 'nullable|uuid|exists:extras,id',
            'extras.*.name'       => 'required_with:extras|string|max:255',
            'extras.*.is_available'  => 'required',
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
        $product->description = $request->description;
        $product->type = $request->type;
        $product->price = $request->price;
        $product->discount = $request->discount ?? 0;

        $product->total_price = $product->discount > 0
            ? $product->price - ($product->price * ($product->discount / 100))
            : $product->price;

        $product->is_stock_available = $request->is_stock_available == 1 ? 1 : 0;
        $product->stock = $request->stock;
        $product->min_stock = $request->min_stock;
        $product->is_serving_temperature_on = $request->is_serving_temperature_on == 1 ? 1 : 0;
        $product->category_id = $request->category_id;

        $product->save();

        $existingIds = $product->extras()->pluck('id')->toArray();
        $sentIds = [];

        if (!empty($request['extras'])) {
            foreach ($request['extras'] as $extra) {
                if (!empty($extra['id'])) {
                    // update item lama
                    $product->extras()->where('id', $extra['id'])->update([
                        'name'      => $extra['name'],
                        'is_available' => $extra['is_available'],
                    ]);
                    $sentIds[] = $extra['id'];
                } else {
                    // tambah item baru
                    $newExtra = $product->extras()->create([
                        'id'        => Str::uuid(),
                        'name'      => $extra['name'],
                        'is_available' => $extra['is_available'],
                    ]);
                    $sentIds[] = $newExtra->id;
                }
            }
        }

        // hapus item lama yang tidak dikirim lagi
        $toDelete = array_diff($existingIds, $sentIds);
        if (!empty($toDelete)) {
            $product->extras()->whereIn('id', $toDelete)->delete();
        }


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


    public function checkStock()
    {
        $products = Product::select('id', 'name', 'stock', 'min_stock', 'is_stock_available')
            ->whereColumn('stock', '<=', 'min_stock')
            ->where('is_stock_available', 0)
            ->get();

        return response()->json($products);
    }

    public function deactivate(Product $product)
    {
        $product->update(['is_stock_available' => 1]);

        return response()->json([
            'success' => true,
            'message' => 'Produk berhasil dinonaktifkan',
            'product' => $product,
        ]);
    }
}
