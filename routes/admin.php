<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Admin Auth Routes (Guest)
|--------------------------------------------------------------------------
*/

Route::prefix('admin')->name('admin.')->group(function () {

    Route::middleware('guest:admin')->group(function () {
        Route::get('/login', [\App\Http\Controllers\Admin\Auth\LoginController::class, 'showLoginForm'])
            ->name('login');

        Route::post('/login', [\App\Http\Controllers\Admin\Auth\LoginController::class, 'login'])
            ->name('login.submit');
    });

    /*
|--------------------------------------------------------------------------
| Admin Protected Routes
|--------------------------------------------------------------------------
*/

    Route::middleware('auth:web')->group(function () {

        Route::get('/dashboard', [\App\Http\Controllers\Admin\Dashboard\DashboardController::class, 'index'])->name('dashboard');

        Route::get('/profile', [\App\Http\Controllers\Admin\Profile\ProfileController::class, 'index'])->name('profile');
        Route::get('/edit-profile', [\App\Http\Controllers\Admin\Profile\ProfileController::class, 'edit'])->name('profile.edit');
        Route::put('/update-profile/{admin}', [\App\Http\Controllers\Admin\Profile\ProfileController::class, 'update'])->name('profile.update');

        // Doctor
        Route::get('/doctors/list', [\App\Http\Controllers\Admin\Doctors\DoctorController::class, 'index'])->name('doctors.index');
        Route::get('/doctors/create', [\App\Http\Controllers\Admin\Doctors\DoctorController::class, 'create'])->name('doctors.create');
        Route::post('/doctors/store', [\App\Http\Controllers\Admin\Doctors\DoctorController::class, 'store'])->name('doctors.store');
        Route::get('/doctors/edit/{doctor}', [\App\Http\Controllers\Admin\Doctors\DoctorController::class, 'edit'])->name('doctors.edit');
        Route::put('/doctors/update/{doctor}', [\App\Http\Controllers\Admin\Doctors\DoctorController::class, 'update'])->name('doctors.update');
        Route::delete('/doctors/destroy/{doctor}', [\App\Http\Controllers\Admin\Doctors\DoctorController::class, 'destroy'])->name('doctors.destroy');
        Route::get('/doctors/view/{doctor}', [\App\Http\Controllers\Admin\Doctors\DoctorController::class, 'view'])->name('doctors.view');
        Route::post('/doctors/{id}/toggle', [\App\Http\Controllers\Admin\Doctors\DoctorController::class, 'toggle'])->name('doctors.toggle');

        // Sub Admin
        Route::get('/sub-admin/list', [\App\Http\Controllers\Admin\SubAdmin\SubAdminController::class, 'index'])->name('sub-admin.index');
        Route::get('/sub-admin/create', [\App\Http\Controllers\Admin\SubAdmin\SubAdminController::class, 'create'])->name('sub-admin.create');
        Route::post('/sub-admin/store', [\App\Http\Controllers\Admin\SubAdmin\SubAdminController::class, 'store'])->name('sub-admin.store');
        Route::get('/sub-admin/edit/{subAdmin}', [\App\Http\Controllers\Admin\SubAdmin\SubAdminController::class, 'edit'])->name('sub-admin.edit');
        Route::put('/sub-admin/update/{subAdmin}', [\App\Http\Controllers\Admin\SubAdmin\SubAdminController::class, 'update'])->name('sub-admin.update');
        Route::delete('/sub-admin/destroy/{subAdmin}', [\App\Http\Controllers\Admin\SubAdmin\SubAdminController::class, 'destroy'])->name('sub-admin.destroy');
        Route::get('/sub-admin/view/{subAdmin}', [\App\Http\Controllers\Admin\SubAdmin\SubAdminController::class, 'view'])->name('sub-admin.view');
        Route::post('/sub-admin/{id}/toggle', [\App\Http\Controllers\Admin\SubAdmin\SubAdminController::class, 'toggle'])->name('sub-admin.toggle');

        // Revenue
        Route::get('/revenue/list', [\App\Http\Controllers\Admin\Revenue\RevenueController::class, 'index'])->name('revenue.index');

        // Blogs
        Route::get('blogs', [\App\Http\Controllers\Admin\Blogs\BlogController::class, 'index'])->name('blog.index');
        Route::get('blogs/create', [\App\Http\Controllers\Admin\Blogs\BlogController::class, 'create'])->name('blog.create');
        Route::post('blogs/store', [\App\Http\Controllers\Admin\Blogs\BlogController::class, 'store'])->name('blog.store');
        Route::get('blogs/edit/{blog}', [\App\Http\Controllers\Admin\Blogs\BlogController::class, 'edit'])->name('blog.edit');
        Route::get('blogs/update/{blog}', [\App\Http\Controllers\Admin\Blogs\BlogController::class, 'update'])->name('blog.update');
        Route::get('blogs/view/{blog}', [\App\Http\Controllers\Admin\Blogs\BlogController::class, 'view'])->name('blog.view');
        Route::delete('/blogs/destroy/{blog}', [\App\Http\Controllers\Admin\Blogs\BlogController::class, 'destroy'])->name('blog.destroy');
        Route::post('/blogs/{id}/toggle', [\App\Http\Controllers\Admin\Blogs\BlogController::class, 'toggle'])->name('blog.toggle');

        //Cms
        Route::get('cms/services',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'index'])->name('service.index');
        Route::get('cms/services/create',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'create'])->name('service.create');
        Route::get('cms/services/edit/{slider}',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'edit'])->name('service.edit');
        Route::put('cms/services/edit/{slider}',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'update'])->name('service.update');
        Route::delete('cms/services/destroy/{slider}',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'destroy'])->name('service.destroy');
        Route::post('cms/services/{id}/toggle',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'toggle'])->name('service.toggle');

        Route::get('cms/sliders',[\App\Http\Controllers\Admin\Cms\SliderController::class,'index'])->name('sliders.index');
        Route::get('cms/sliders/create',[\App\Http\Controllers\Admin\Cms\SliderController::class,'create'])->name('sliders.create');

        Route::post('cms/sliders/store',[\App\Http\Controllers\Admin\Cms\SliderController::class,'store'])->name('sliders.store');
        Route::get('cms/sliders/edit/{slider}',[\App\Http\Controllers\Admin\Cms\SliderController::class,'edit'])->name('sliders.edit');
        Route::put('cms/sliders/edit/{slider}',[\App\Http\Controllers\Admin\Cms\SliderController::class,'update'])->name('sliders.update');
        Route::delete('cms/sliders/destroy/{slider}',[\App\Http\Controllers\Admin\Cms\SliderController::class,'destroy'])->name('sliders.destroy');
        Route::post('cms/sliders/{id}/toggle',[\App\Http\Controllers\Admin\Cms\SliderController::class,'toggle'])->name('sliders.toggle');
        Route::post('cms/sliders/reorder', [\App\Http\Controllers\Admin\Cms\SliderController::class, 'reorder'])->name('sliders.reorder');

        Route::get('cms/testimonials',[\App\Http\Controllers\Admin\Cms\TestimonialController::class,'index'])->name('testimonial.index');
        Route::get('cms/testimonials/create',[\App\Http\Controllers\Admin\Cms\TestimonialController::class,'create'])->name('testimonial.create');
        Route::post('cms/testimonials/store',[\App\Http\Controllers\Admin\Cms\TestimonialController::class,'store'])->name('testimonial.store');
        Route::get('cms/testimonials/edit/{testimonial}',[\App\Http\Controllers\Admin\Cms\TestimonialController::class,'edit'])->name('testimonial.edit');
        Route::put('cms/testimonials/update/{testimonial}',[\App\Http\Controllers\Admin\Cms\TestimonialController::class,'update'])->name('testimonial.update');
        Route::delete('cms/testimonials/destroy/{testimonial}',[\App\Http\Controllers\Admin\Cms\TestimonialController::class,'destroy'])->name('testimonial.destroy');
        Route::post('cms/testimonials/{id}/toggle',[\App\Http\Controllers\Admin\Cms\TestimonialController::class,'toggle'])->name('testimonial.toggle');

        Route::get('cms/services',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'index'])->name('service.index');
        Route::get('cms/services/create',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'create'])->name('service.create');
        Route::post('cms/services/store',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'store'])->name('service.store');
        Route::get('cms/services/edit/{service}',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'edit'])->name('service.edit');
        Route::put('cms/services/update/{service}',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'update'])->name('service.update');
        Route::get('cms/services/view/{service}',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'view'])->name('service.view');
        Route::delete('cms/services/destroy/{service}',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'destroy'])->name('service.destroy');
        Route::post('cms/services/{id}/toggle',[\App\Http\Controllers\Admin\Cms\ServiceController::class,'toggle'])->name('service.toggle');

        Route::get('chats',[\App\Http\Controllers\Admin\Chat\ChatController::class,'index'])->name('chat.index');

        // Support Ticket
        Route::get('/support-tickets', [\App\Http\Controllers\Admin\SupportTickets\SupportTicketController::class, 'index'])->name('support-tickets.index');
        Route::get('/support-tickets/view/{id}', [\App\Http\Controllers\Admin\SupportTickets\SupportTicketController::class, 'view'])->name('support-tickets.view');
        Route::delete('/support-tickets/destroy/{id}', [\App\Http\Controllers\Admin\SupportTickets\SupportTicketController::class, 'destroy'])->name('support-tickets.destroy');
        Route::post('/support-tickets/reply/{id}', [\App\Http\Controllers\Admin\SupportTickets\SupportTicketController::class, 'reply'])->name('support-tickets.reply');
        Route::put('support-tickets/{ticket}/status',[\App\Http\Controllers\Admin\SupportTickets\SupportTicketController::class,'update_status'])->name('support-tickets.update-status');


        // ===== LOGOUT =====
        Route::post('/logout', function () {
            auth()->guard('web')->logout();
            request()->session()->invalidate();
            request()->session()->regenerateToken();
            return redirect()->route('admin.login')->with(["success" => "You have successfully logged out!"]);
        })->name('logout');
    });
});
