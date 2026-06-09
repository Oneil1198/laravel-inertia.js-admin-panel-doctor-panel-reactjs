<?php

namespace App\Http\Controllers\Admin\Chat;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ChatController extends Controller
{
     public function index(Request $request){

     return Inertia::render('Admin/Chat/Index', [
            'page' => 'Chats',
            'title' => 'Chats',
            'category' => '',
            'filters' => $request->only('search', 'status'),
        ]);

     }
}
