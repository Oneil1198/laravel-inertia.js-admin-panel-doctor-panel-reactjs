<?php

namespace App\Http\Controllers\Admin\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Auth;
use App\Models\User;

class LoginController extends Controller
{
    public function showLoginForm()
    {
        return Inertia::render('Admin/Auth/SignIn', [
            'title' => 'Sign In | ' . env('APP_NAME'),
        ]);
    }
    public function login(Request $request)
    {
      $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'min:6'],
        ]);

        if (!Auth::guard('web')->attempt(
            $credentials,
            $request->boolean('remember')
        )) {
            return back()->withErrors([
                'email' => 'Invalid email or password.',
            ]);
        }
        
        $admin = User::where('email', $request->email)->first();
        // $request->session()->regenerate();

       if (!in_array($admin->role, [User::ROLE_ADMIN, User::ROLE_SUB_ADMIN])) {
            Auth::guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
 
            return back()->withErrors([
                'email' => 'You are not authorized to access the admin panel.',
            ]);
        }
 
        $request->session()->regenerate();
 
        return redirect()->route('admin.dashboard')
            ->with('success', 'Welcome back, ' . $admin->name . '!');
    }

    public function resetPassword()
    {
        return Inertia::render('Admin/Auth/ResetPassword', [
            'title' => 'Reset Password | ' . env('APP_NAME'),
        ]);
    }
}
