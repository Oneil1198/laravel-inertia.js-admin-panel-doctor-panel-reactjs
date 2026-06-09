<?php

namespace App\Http\Controllers\Admin\Doctors;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;
use App\Models\ClinicalSpeciality;
use App\Models\Salutation;
use Illuminate\Support\Facades\Hash;

class DoctorController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->get('search');
        $status = strtolower($request->get('status'));

        $users = User::query()
            ->withCount('orders')
            ->withSum('orders', 'amount')
            ->with(['clinicalSpeciality', 'salutation'])
            ->where('role', User::ROLE_DOCTOR)
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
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

        return Inertia::render('Admin/Doctors/Index', [
            'page' => 'Doctors',
            'title' => 'Doctors List',
            'doctors' => $users,
            'filters' => $request->only('search', 'status'),
        ]);
    }

    public function create()
    {
        $salutationList = Salutation::getSalutationList();
        $clinicalList = ClinicalSpeciality::getClinicalSpecialityList();
        return Inertia::render('Admin/Doctors/Create', [
            'page' => 'User',
            'title' => 'Create New User',
            'salutationList' => $salutationList,
            'clinicalList' => $clinicalList
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'salutations' => 'required|exists:salutations,id',
            'name' => 'required|string|max:255',
            'practice_name' => 'nullable|string|max:255',
            'clinical_speciality' => 'required|exists:clinical_specialities,id',
            'email' => 'required|email|unique:users,email',
            'country_code' => 'nullable|string|max:10',
            'phone' => 'nullable|string|max:20',
            'phone_code' => 'nullable|string|max:10',
            'address' => 'required|string|max:500',
            'country' => 'nullable|string|max:10',
            'zip_code' => 'nullable|string|max:12',
        ]);

        User::create([
            'salutations_id' => $validated['salutations'],
            'name' => $validated['name'],
            'practice_name' => $validated['practice_name'] ?? null,
            'clinical_speciality_id' => $validated['clinical_speciality'],
            'email' => $validated['email'],
            'phone_code' => $validated['phone_code'] ?? null,
            'country_code' => $validated['country_code'] ?? null,
            'phone' => $validated['phone'] ?? null,
            'address' => $validated['address'],
            'country' => $validated['country'] ?? 'India',
            'pincode' => $validated['zip_code'] ?? null,
            'role' => User::ROLE_DOCTOR,
            'password' => Hash::make('Test@123'),
            'status' => true,
        ]);

        return redirect()
            ->route('admin.doctors.index')
            ->with('success', 'Doctor created successfully');
    }
    public function edit(User $doctor)
    {
       return Inertia::render('Admin/Doctors/Edit', [
        'user'           => $doctor->load(['salutation', 'clinicalSpeciality']),
        'salutationList' => Salutation::select('id', 'title')->where('is_active', true)->get(),
        'clinicalList'   => ClinicalSpeciality::select('id', 'title')->where('is_active', true)->get(),
    ]);
    }
    public function update(Request $request, User $doctor)
    {
       $validated = $request->validate([
        'salutations_id'         => 'required|exists:salutations,id',
        'name'                   => 'required|string|max:255',
        'practice_name'          => 'nullable|string|max:255',
        'clinical_speciality_id' => 'required|exists:clinical_specialities,id',
        'email'                  => 'required|email|unique:users,email,' . $doctor->id,
        'phone'                  => 'nullable|string|max:20',
        'phone_code'             => 'nullable|string|max:10',
        'country_code'           => 'nullable|string|max:10',
        'address'                => 'required|string|max:500',
        'country'                => 'nullable|string|max:100',
        'zip_code'               => 'nullable|string|max:12',
    ]);

    $doctor->update([
        ...$validated,
        'pincode' => $validated['zip_code'] ?? null,
    ]);
      return redirect()
            ->route('admin.doctors.index')
            ->with('success', 'Doctor updated successfully');
    }


    public function view(Request $request, User $customer)
    {
        $addressSearch = $request->address_search;
        $orderSearch = $request->order_search;

        return Inertia::render('Admin/Customers/View', [
            'page' => 'Customer',
            'title' => 'View Customer',
            'customer' => $customer,
            'address' => $customer->addresses()
                ->when($addressSearch, function ($q) use ($addressSearch) {
                    $q->where('address', 'like', "%{$addressSearch}%")
                        ->orWhere('city', 'like', "%{$addressSearch}%")
                        ->orWhere('state', 'like', "%{$addressSearch}%");
                })
                ->get(),

            'orders' => $customer->orders()
                ->when($orderSearch, function ($q) use ($orderSearch) {
                    $q->where('id', 'like', "%{$orderSearch}%")
                        ->orWhere('payment_mode', 'like', "%{$orderSearch}%");
                })
                ->latest()
                ->get(),

            'filters' => $request->only(['address_search', 'order_search']),

            'stats' => [
                'total_orders' => $customer->orders()->count(),
                'total_amount' => $customer->orders()->sum('sub_total'),
                'pending_orders' => $customer->orders()->where('status', 'pending')->count(),
            ],

        ]);
    }

    public function toggle($id)
    {
        $category = User::findOrFail($id);
        $category->status = request('status');
        $category->save();

        return back()->with('success', 'Doctor status changed successfully');
    }

    public function destroy(User $customer)
    {
        // dd($customer);
        $customer->delete();

        return back()->with('success', 'Doctor deleted successfully');
    }
}