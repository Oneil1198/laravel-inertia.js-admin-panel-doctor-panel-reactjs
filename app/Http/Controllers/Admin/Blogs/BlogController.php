<?php

namespace App\Http\Controllers\Admin\Blogs;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Blog;
use Inertia\Inertia;

class BlogController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->get('search');
        $status = strtolower($request->get('status'));

        $blogs = Blog::query()
        ->with('createdBy:id,name')
         ->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('title',       'like', "%{$search}%")
                  ->orWhere('author_name', 'like', "%{$search}%")
                  ->orWhere('url',        'like', "%{$search}%");
            });
        })

        ->when($status && $status !== 'all', function ($query) use ($status) {
            $query->where('status', $status === 'active' ? 1 : 0);
        })

        ->latest()
        ->paginate(10)
        ->withQueryString();
       return Inertia::render('Admin/Blog/Index', [
            'page' => 'Blogs',
            'title' => 'Blog List',
            'blogs' => $blogs,
            'filters' => $request->only('search', 'status'),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Blog/Create', [
            'page' => 'Blog',
            'title' => 'Create New Blog'
        ]);
    }
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'             => 'required|string|max:255',
            'url'               => 'nullable|string|unique:blogs,url|max:255',
            'author_name'       => 'required|string|max:255',
            'short_description' => 'required|string|max:500',
            'description'       => 'required|string',
            'image'             => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'tags'              => 'nullable|array',
            'meta_title'        => 'nullable|string|max:255',
            'meta_description'  => 'nullable|string|max:500',
            'meta_keywords'     => 'nullable|string|max:255',
        ]);

        // Handle image upload
        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('blogs', 'public');
        }

        $blog = Blog::create($validated);

        return redirect()
            ->route('admin.blog.index')
            ->with('success', 'Blog created successfully.');
    }
    public function edit(Blog $blog)
    {

        return Inertia::render('Admin/Blog/Edit', [
            'title' => 'Edit Blog',
            'page' => 'Blogs',
            'blogs' => $blog,
        ]);
    }


    public function toggle($id)
    {
        $blog = Blog::findOrFail($id);
        $blog->status = request('status');
        $blog->save();

        return back()->with('success', 'Blog status changed successfully');
    }
     public function destroy(Blog $blog)
    {
        $blog->delete();

        return back()->with('success', 'Blog deleted successfully');
    }
}
