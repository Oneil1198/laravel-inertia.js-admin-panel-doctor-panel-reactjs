<?php

namespace App\Http\Controllers\Admin\Cms;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Testimonial;
use Inertia\Inertia;
use Illuminate\Container\Attributes\DB;

class TestimonialController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->get('search');
        $status = strtolower($request->get('status'));

        $testimonial = Testimonial::query()
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%");
                });
            })

            ->when($status && $status !== 'all', function ($query) use ($status) {
                $query->where('status', $status === 'active' ? 1 : 0);
            })

            ->OrderBy('order', 'ASC')
            ->paginate(10)
            ->withQueryString();
        return Inertia::render('Admin/Testimonial/Index', [
            'page' => 'Testimonial',
            'title' => 'Testimonial List',
            'testimonial' => $testimonial,
            'filters' => $request->only('search', 'status'),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Testimonial/Create', [
            'page' => 'Testimonial',
            'title' => 'Create New Testimonial'
        ]);
    }
    /**
     * Store a newly created testimonial.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'    => 'required|string|max:255',
            'content' => 'required|string',
            'status'  => 'required|boolean',
            'order'   => 'nullable|integer',
            'image'   => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        // Handle image upload
        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')
                ->store('testimonials', 'public');
        }

        Testimonial::create($validated);

        return redirect()
            ->route('admin.testimonial.index')
            ->with('success', 'Testimonial created successfully.');
    }

    public function edit(Testimonial $testimonial)
    {

        return Inertia::render('Admin/Testimonial/Edit', [
            'title' => 'Edit Testimonial',
            'page' => 'Testimonial',
            'testimonial' => $testimonial,
        ]);
    }

    public function update(Request $request, Testimonial $testimonial)
    {
        $validated = $request->validate([
            'image'  => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'content' => ['required', 'string'],
            'name'  => ['required', 'string'],
            'status' => ['boolean']
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('sliders', 'public');
        }

        $testimonial->update($validated);

        return redirect()->route('admin.testimonial.index')
            ->with('success', 'Testimonial updated successfully.');
    }



    public function toggle($id)
    {
        $slider = Testimonial::findOrFail($id);
        $slider->status = request('status');
        $slider->save();

        return back()->with('success', 'Testimonial status changed successfully');
    }
    public function destroy(Testimonial $testimonial)
    {
        $deletedOrder = $testimonial->order;
        $testimonial->delete();
        $this->reorderAfterDelete($deletedOrder);

        return back()->with('success', 'Testimonial deleted successfully');
    }
    private function reorderAfterDelete(int $deletedOrder): void
    {
        \DB::transaction(function () use ($deletedOrder) {
            Testimonial::where('order', '>', $deletedOrder)
                ->orderBy('order')
                ->each(function (Testimonial $testimonial) {
                    $testimonial->decrement('order');
                });
        });
    }
    public function reorder(Request $request)
    {
        foreach ($request->order as $item) {
            Testimonial::where('id', $item['id'])->update(['order' => $item['order']]);
        }

        return back()->with('success', 'Testimonial order updated successfully.');
    }
}
