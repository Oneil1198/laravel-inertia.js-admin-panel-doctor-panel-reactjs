<?php

namespace App\Http\Controllers\Admin\Cms;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Slider;
use DB;

class SliderController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->get('search');
        $status = strtolower($request->get('status'));

        $slider = Slider::query()
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('layer1',       'like', "%{$search}%")
                        ->orWhere('layer2', 'like', "%{$search}%")
                        ->orWhere('layer3',        'like', "%{$search}%");
                });
            })

            ->when($status && $status !== 'all', function ($query) use ($status) {
                $query->where('status', $status === 'active' ? 1 : 0);
            })

            ->OrderBy('order', 'ASC')
            ->paginate(10)
            ->withQueryString();
        return Inertia::render('Admin/Slider/Index', [
            'page' => 'Sliders',
            'title' => 'Slider List',
            'sliders' => $slider,
            'filters' => $request->only('search', 'status'),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Slider/Create', [
            'page' => 'Slider',
            'title' => 'Create New Slider'
        ]);
    }
    public function store(Request $request)
    {
        $validated = $request->validate([
            'image'  => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'layer1' => ['required', 'string', 'max:255'],
            'layer2' => ['required', 'string', 'max:255'],
            'layer3' => ['required', 'string', 'max:255'],
            'color'  => ['nullable', 'string', 'max:20'],
            'status' => ['boolean'],
            'order'  => ['nullable', 'integer', 'min:0'],
        ]);


        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('sliders', 'public');
        }

        Slider::create($validated);

        return redirect()
            ->route('admin.sliders.index')
            ->with('success', 'Slider created successfully.');
    }
    public function edit(Slider $slider)
    {

        return Inertia::render('Admin/Slider/Edit', [
            'title' => 'Edit Slider',
            'page' => 'Slider',
            'slider' => $slider,
        ]);
    }

    public function update(Request $request, Slider $slider)
    {
        $validated = $request->validate([
            'image'  => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'layer1' => ['required', 'string', 'max:255'],
            'layer2' => ['required', 'string', 'max:255'],
            'layer3' => ['required', 'string', 'max:255'],
            'color'  => ['nullable', 'string', 'max:20'],
            'status' => ['boolean']
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('sliders', 'public');
        }

        $slider->update($validated);

        return redirect()->route('admin.sliders.index')
            ->with('success', 'Slider updated successfully.');
    }



    public function toggle($id)
    {
        $slider = Slider::findOrFail($id);
        $slider->status = request('status');
        $slider->save();

        return back()->with('success', 'Slider status changed successfully');
    }
    public function destroy(Slider $slider)
    {
        $deletedOrder = $slider->order;
        $slider->delete();
        $this->reorderAfterDelete($deletedOrder);

        return back()->with('success', 'Slider deleted successfully');
    }
    private function reorderAfterDelete(int $deletedOrder): void
    {
        \DB::transaction(function () use ($deletedOrder) {
            Slider::where('order', '>', $deletedOrder)
                ->orderBy('order')
                ->each(function (Slider $slider) {
                    $slider->decrement('order');
                });
        });
    }
    public function reorder(Request $request)
    {
        foreach ($request->order as $item) {
            Slider::where('id', $item['id'])->update(['order' => $item['order']]);
        }

        return back()->with('success', 'Order updated successfully.');
    }
}
