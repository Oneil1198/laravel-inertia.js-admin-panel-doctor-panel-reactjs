<?php

namespace App\Http\Controllers\Admin\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SignInController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Auth/SignIn', [
            'title' => 'Sign In | ' . env('APP_NAME'),
        ]);
    }
    public function resetPassword()
    {
        return Inertia::render('Admin/Auth/ResetPassword', [
            'title' => 'Reset Password | ' . env('APP_NAME'),
        ]);
    }
}
