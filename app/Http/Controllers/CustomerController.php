<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    public function index()
    {
        return Customer::paginate(10);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => "required|string|max:255",
            "email" => "required|email|unique:customers,email",
            "avatar_url" => "nullable|url",
        ]);

        return Customer::create($validated);
    }

    public function show(Customer $customer)
    {
        return $customer;
    }

    public function update(Request $request, Customer $customer)
    {
        $validated = $request->validate([
            'name' => "sometimes|string|max:255",
            "email" => "sometimes|email|unique:customers,email",
            "avatar_url" => "sometimes|url",
        ]);

        $customer->update($validated);

        return $customer;
    }

    public function destroy(Customer $customer)
    {
        $customer->delete();

        return response()->noContent();
    }
}
