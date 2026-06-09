<?php

namespace App\Http\Controllers\Admin\Address;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\UserAddress;
use App\Models\User;

class AddressController extends Controller
{
    public function create($customerId)
    {
        return Inertia::render('Admin/Address/Create', [
            'page' => 'User',
            'title' => 'Create New Address',
            'customerId' => $customerId
        ]);
    }
    public function store(Request $request, $customerId)
    {
        $request->validate([
            'address' => 'required|string|max:255',
            'landmark' => 'required|string|max:255',
            'address_type' => 'required|in:home,office,other',
        ]);

        UserAddress::create([
            'user_id' => $customerId,
            'address' => $request->address,
            'address1' => $request->address1,
            'landmark' => $request->landmark,
            'address_type' => $request->address_type,
        ]);

        return redirect()
            ->route('admin.customers.view', $customerId)
            ->with('success', 'Address created successfully');
    }
    public function edit($customerId, $id)
    {
        $customer = User::findOrFail($customerId);
        $address  = UserAddress::where('user_id', $customerId)->findOrFail($id);

        return Inertia::render('Admin/Address/Edit', [
            'customer' => $customer,
            'address' => $address,
        ]);
    }
    public function update(Request $request, $customerId, $id)
    {
        $request->validate([
            'address' => 'required|string|max:255',
            'address1' => 'nullable|string|max:255',
            'landmark' => 'required|string|max:255',
            'address_type' => 'required|in:Home,Office,Others',
        ]);

        $address = UserAddress::where('user_id', $customerId)
            ->where('id', $id)
            ->firstOrFail();

        $address->update([
            'address' => $request->address,
            'address1' => $request->address1,
            'landmark' => $request->landmark,
            'address_type' => $request->address_type,
        ]);

        return redirect()
            ->route('admin.customers.view', $customerId)
            ->with('success', 'Address updated successfully.');
    }
}
