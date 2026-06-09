<?php

namespace App\Http\Controllers\Admin\Dashboard;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Dashboard/Dashboard', [
            'page' => 'dashboard',
            'title' => 'Admin Dashboard',
            'stats' => [
                'users' => 120,
                'orders' => 45,
                'revenue' => 98000,
            ],
        ]);
    }
}
