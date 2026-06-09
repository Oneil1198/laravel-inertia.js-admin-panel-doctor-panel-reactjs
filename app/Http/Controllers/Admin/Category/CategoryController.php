<?php

namespace App\Http\Controllers\Admin\Category;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Category;
use Inertia\Inertia;
use App\Traits\S3BucketTrait;
use DB;

class CategoryController extends Controller
{
    use S3BucketTrait;
    public function index(Request $request)
    {
        $search = $request->get('search');
        $status = strtolower($request->get('status'));

        $users = Category::query()
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%");
                });
            })
            ->when($status && $status !== 'all', function ($query) use ($status) {
                if ($status === 'inactive') {
                    $query->where('status', '0');
                }

                if ($status === 'active') {
                    $query->where('status', '1');
                }
            });

        $users = $users->latest()->paginate(10)->withQueryString();

        return Inertia::render('Admin/Category/Index', [
            'page' => 'Categories',
            'title' => 'Categories List',
            'category' => $users,
            'filters' => $request->only('search', 'status'),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Category/Create', [
            'page' => 'Categories',
            'title' => 'Create New Category'
        ]);
    }
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'parent_id' => 'nullable|exists:categories,id',
        ]);

        DB::beginTransaction();
        $image_url = '';
        if ($request->hasFile('image')) {
            $upload = $this->uploadFileToS3($request->file('image'));

            if ($upload['success']) {
                $image_url = $upload['url'];
            }
        }


        try {
            Category::create([
                'name' => $request->name,
                'description' => $request->description,
                'parent_id' => $request->parent_id,
                'show_in_menu' => $request->show_in_menu,
                'image_url' => $image_url,
                'depth' => 0,
            ]);

            DB::commit();
            return redirect()->route('admin.categories.index')->with('success', 'Category created successfully');
        } catch (\Exception $e) {
            DB::rollBack();

            return back()->with('error', $e->getMessage());
        }
    }
    private function uploadSingleImage($file)
    {
        if (!$file) {
            return null;
        }

        $result = $this->uploadFileToS3($file);
        if (!$result['success']) {
            toastr()->error('Failed to upload image : ' . ($result['message'] ?? 'Unknown error'));
            return null;
        }

        return [
            'url' => $result['url'],
            'original_name' => $result['original_name']
        ];
    }

    public function edit(Category $category)
    {

        return Inertia::render('Admin/Category/Edit', [
            'title' => 'Edit Category',
            'page' => 'Categories',
            'category' => $category,
        ]);
    }

    public function update(Request $request, Category $category)
    {
    //   dd($category);
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'parent_category' => 'nullable|exists:categories,id',
            'show_in_menu' => 'boolean',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        DB::beginTransaction();
       
        try {
            $image_url = $category->image_url;

            if ($request->hasFile('image')) {
                $upload = $this->uploadFileToS3($request->file('image'));
                if ($upload['success']) {
                    $image_url = $upload['url'];
                }
            }

            $category->update([
                'name' => $request->name,
                'description' => $request->description,
                'parent_id' => $request->parent_category,
                'show_in_menu' => $request->show_in_menu ?? 0,
                'image_url' => $image_url,
                'meta_title'=>$request->meta_title,
                'meta_description'=>$request->meta_description,
                'meta_keyword'=>$request->meta_keyword
            ]);

            DB::commit();

            return redirect()
                ->route('admin.categories.index')
                ->with('success', 'Category updated successfully');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', $e->getMessage());
        }
    }

    public function destroy(Category $category)
    {
        $category->delete();

        return back()->with('success', 'Category deleted successfully');
    }
    public function toggle($id)
    {
        $category = Category::findOrFail($id);
        $category->status = request('status');
        $category->save();

        return back()->with('success', 'Category status changed successfully');
    }
    public function toggle_menu($id)
    {
        $category = Category::findOrFail($id);
        $category->show_in_menu = request('status');
        $category->save();

        return back()->with('success', 'Category menu status changed successfully');
    }
}
