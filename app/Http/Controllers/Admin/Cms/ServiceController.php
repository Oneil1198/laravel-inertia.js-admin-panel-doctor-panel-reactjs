<?php

namespace App\Http\Controllers\Admin\Cms;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Service;

class ServiceController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->get('search');
        $status = strtolower($request->get('status'));

        $service = Service::query()
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%");
                });
            })

            ->when($status && $status !== 'all', function ($query) use ($status) {
                $query->where('status', $status === 'active' ? 1 : 0);
            })

            ->latest()
            ->paginate(10)
            ->withQueryString();
        return Inertia::render('Admin/Service/Index', [
            'page' => 'Service',
            'title' => 'Service List',
            'service' => $service,
            'filters' => $request->only('search', 'status'),
        ]);
    }
    public function create()
    {
        return Inertia::render('Admin/Service/Create', [
            'page' => 'Service',
            'title' => 'Create New Service'
        ]);
    }
    public function store(Request $request)
    {
        $validated = $request->validate([
            'image'  => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'title' => ['required', 'string', 'max:255'],
            'title_other' => ['required', 'string', 'max:255'],
            'status' => ['boolean']
        ]);


        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('sliders', 'public');
        }

        Service::create($validated);

        return redirect()
            ->route('admin.service.index')
            ->with('success', 'Service created successfully.');
    }
    public function edit(Service $service)
    {

        return Inertia::render('Admin/Service/Edit', [
            'title' => 'Edit Service',
            'page' => 'Service',
            'service' => $service,
        ]);
    }
    public function view(Service $service)
    {

        return Inertia::render('Admin/Service/View', [
            'title' => 'View Service',
            'page' => 'Service',
            'service' => $service,
        ]);
    }
    public function toggle($id)
    {
        $service = Service::findOrFail($id);
        $service->status = request('status');
        $service->save();

        return back()->with('success', 'Service status changed successfully');
    }
    public function destroy(Service $slider)
    {

        $slider->delete();

        return back()->with('success', 'Service deleted successfully');
    }
}
