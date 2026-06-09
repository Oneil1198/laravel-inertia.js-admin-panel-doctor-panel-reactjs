<?php

namespace App\Http\Controllers\Admin\Revenue;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
class RevenueController extends Controller
{
   public function index()
    {
        return Inertia::render('Admin/Revenue/Index', [
            'page' => 'Revenue',
            'title' => 'Revenue',
            'stats' => [
                'users' => 120,
                'orders' => 45,
                'revenue' => 98000,
            ],
        ]);
    }
}
