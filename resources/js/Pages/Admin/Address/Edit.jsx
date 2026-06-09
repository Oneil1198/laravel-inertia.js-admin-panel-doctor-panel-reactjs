import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { useForm, router } from "@inertiajs/react";
import { route } from "ziggy-js";

export default function Edit({ customer, address }) {
    const { data, setData, put, processing, errors } = useForm({
        address: address.address || "",
        address1: address.address1 || "",
        landmark: address.landmark || "",
        address_type: address.address_type || "home",
    });

     const submit = (e) => {
        e.preventDefault();
        put(
            route("admin.address.update", {
                customerId: customer?.id,
                id: address.id,
            })
        );
    };

    return (
        <>
            <PageMeta title="Edit Address" />
            <PageBreadcrumb
                pageList="Customers"
                pageTitle="Edit Address"
                url={`/admin/customers/view/${customer?.id}`}
                homeUrl="/admin/dashboard"
            />

            <form onSubmit={submit} className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                {/* LEFT SIDE */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="rounded-xl border bg-white p-6">
                        <h3 className="mb-4 text-sm font-semibold text-gray-800">Address Information</h3>

                        {/* Address */}
                        <Input
                            label="Address"
                            required
                            value={data.address}
                            onChange={(e) => setData("address", e.target.value)}
                            error={errors.address}
                        />

                        {/* Address1 */}
                        <Input
                            label="Address1"
                            value={data.address1}
                            onChange={(e) => setData("address1", e.target.value)}
                            error={errors.address1}
                        />

                        {/* Landmark */}
                        <Input
                            label="Landmark"
                            required
                            value={data.landmark}
                            onChange={(e) => setData("landmark", e.target.value)}
                            error={errors.landmark}
                        />

                        {/* Address Type */}
                        <div className="mt-4">
                            <p className="mb-2 text-sm font-medium text-gray-700">
                                Type <span className="text-red-500">*</span>
                            </p>

                            <div className="flex gap-6">
                                {["Home", "Office", "Others"].map((type) => (
                                    <label key={type} className="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            name="address_type"
                                            value={type}
                                            checked={data.address_type === type}
                                            onChange={(e) => setData("address_type", e.target.value)}
                                        />
                                        <span className="capitalize">{type}</span>
                                    </label>
                                ))}
                            </div>

                            {errors.address_type && (
                                <p className="text-sm text-red-500 mt-1">{errors.address_type}</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="space-y-6">
                    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                        <div className="rounded-xl border bg-white p-6">
                            <h3 className="mb-4 text-sm font-semibold text-gray-800">
                                Quick Actions
                            </h3>

                            <button
                                type="submit"
                                disabled={processing}
                                className="mb-3 w-full rounded-lg bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-700 disabled:opacity-50"
                            >
                                Update Address
                            </button>

                            <button
                                type="button"
                               onClick={() => router.visit(route("admin.customers.view", customer.id))}
                               className="w-full rounded-lg border px-4 py-2 text-sm text-gray-700"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>

              
            </form>

        </>
    );
}

/* ---------- Reusable Input ---------- */
function Input({ label, required, value, onChange, error }) {
    return (
        <div className="mb-4">
            <label className="block mb-2 text-sm font-medium text-gray-700">
                {label} {required && <span className="text-red-500">*</span>}
            </label>

            <input
                type="text"
                value={value}
                onChange={onChange}
                className="w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />

            {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
        </div>
    );
}

Edit.layout = (page) => <AppLayout>{page}</AppLayout>;
