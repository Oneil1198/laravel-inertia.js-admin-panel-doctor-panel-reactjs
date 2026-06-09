<?php

namespace App\Http\Controllers\Admin\Profile;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;

class ProfileController extends Controller
{
    public function index()
    {
        $user=User::find(auth()->user()->id);
        return Inertia::render('Admin/Profile/Index', [
            'page' => 'Profile',
            'title' => 'Edit Profile',
            'profile' => $user,
        ]);
    }
    public function edit()
    {
        $user=User::find(auth()->user()->id);
        return Inertia::render('Admin/Profile/Edit', [
            'page' => 'Profile',
            'title' => 'Edit Profile',
            'profile' => $user,
        ]);
    }
    public function update(Request $request, User $admin)
    {

        $validated = $request->validate([
            'name'       => 'required|string|max:255',
            'phone_code' => 'required|string|max:5',
            'phone'      => 'required|digits_between:7,15',
            'gender'     => 'required|in:1,2,3',
            'address'    =>'nullable|string'
        ]);

        $admin->update($validated);

        return redirect()
            ->route('admin.profile')
            ->with('success', 'Profile updated successfully');
    }
}
