<?php

namespace App\Http\Controllers\Admin\SubAdmin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class SubAdminController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->get('search');
        $status = strtolower($request->get('status'));

        $users = User::query()->where('role', User::ROLE_SUB_ADMIN)
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                    ;
                });
            })
            ->when($status && $status !== 'all', function ($query) use ($status) {
                if ($status === 'active') {
                    $query->where('status', 1);
                }

                if ($status === 'inactive') {
                    $query->where('status', 0);
                }
            });

        $users = $users->latest()->paginate(10)->withQueryString();

        return Inertia::render('Admin/SubAdmin/Index', [
            'page' => 'Sub Admin',
            'title' => 'Sub Admin List',
            'drivers' => $users,
            'filters' => $request->only('search', 'status'),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/SubAdmin/Create', [
            'page' => 'Sub Admin',
            'title' => 'Create New Sub Admin'
        ]);
    }
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'         => 'required|string|max:255',
            'email'        => 'required|email|unique:users,email',
            'password'         => [
                'required',
                'string',
                'min:8',
                'regex:/[A-Z]/',      // must have uppercase
                'regex:/[0-9]/',      // must have number
                'regex:/[^A-Za-z0-9]/', // must have special char
            ],
            'confirm_password' => 'required|same:password',

        ]);

        User::create([
            'name'   => $validated['name'],
            'email'  => $validated['email'],
            'password' => Hash::make('Test@123'),
            'role' => User::ROLE_SUB_ADMIN,
             'status' => true,

        ]);

        return redirect()
            ->route('admin.sub-admin.index')
            ->with('success', 'Sub admin created successfully');
    }
    public function edit(User $subAdmin)
    {
        return Inertia::render('Admin/SubAdmin/Edit', [
            'page' => 'Sub Admin',
            'title' => 'Edit Driver',
            'user' => $subAdmin

        ]);
    }
    public function update(Request $request, User $subAdmin)
    {
        // dd($driver->email);
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email'      => [
                'required',
                'email',
                Rule::unique('admins', 'email')->ignore($subAdmin->id),
            ]
        ]);

        $subAdmin->update($validated);

        return redirect()
            ->route('admin.sub-admin.index')
            ->with('success', 'Sub admin updated successfully');
    }

    public function view(Request $request, User $subAdmin)
    {
        $orderSearch = $request->order_search;
        return Inertia::render('Admin/SubAdmin/View', [
            'page' => 'SubAdmin',
            'title' => 'View Sub Admin',
            'user' => $subAdmin,
            'filters' => $request->only(['address_search', 'order_search']),

        ]);
    }
    public function toggle($id)
    {
        $category = User::findOrFail($id);
        $category->status = request('status');
        $category->save();

        return back()->with('success', 'Sub admin status changed successfully');
    }
    public function destroy(User $subAdmin)
    {
        $subAdmin->delete();

        return back()->with('success', 'Sub Admin deleted successfully');
    }
}
