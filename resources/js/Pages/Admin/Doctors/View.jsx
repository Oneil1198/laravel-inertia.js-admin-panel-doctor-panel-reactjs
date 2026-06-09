import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { router, Link } from "@inertiajs/react";
import { useState } from "react";
import { route } from "ziggy-js";
import Pagination from "@/Components/Pagination";
import ActionDropdown from "@/Components/ActionDropdown";

export default function View({ customer, filters, address = [], orders = [], stats = {} }) {
    const [addressSearch, setAddressSearch] = useState(filters?.address_search || "");
    const [orderSearch, setOrderSearch] = useState(filters?.order_search || "");
    const applyFilters = (params = {}) => {
        router.get(
            route("admin.customers.view", customer.id),
            {
                address_search: addressSearch,
                order_search: orderSearch,
                ...params,
            },
            {
                preserveScroll: true,
                preserveState: true,
                replace: true,
            }
        );
    };


    const handleAddressSearch = (e) => {
        const value = e.target.value;
        setAddressSearch(value);

        applyFilters({ address_search: value });
    };
    const handleOrderSearch = (e) => {
        const value = e.target.value;
        setOrderSearch(value);

        applyFilters({ order_search: value });
    };


    return (
        <>
            <PageMeta title="Customer Details" />

            <PageBreadcrumb
                pageList="Customers"
                pageTitle="View Customer"
                url="/admin/customers"
                homeUrl="/admin/dashboard"
            />

            {/* PERSONAL INFORMATION */}
            <div className="mb-6 rounded-2xl border border-gray-200 p-5 lg:p-6 dark:border-gray-800">
                <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-800 lg:mb-6 dark:text-white/90">
                        Personal Information
                    </h4>

                    <div className="flex gap-2">
                        <button
                            onClick={() => router.visit(route("admin.customers.index"))}
                            className="shadow-theme-xs flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 lg:inline-flex lg:w-auto dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
                        >
                            ← Back
                        </button>

                        <button
                            onClick={() =>
                                router.visit(route("admin.customers.edit", customer.id))
                            }
                            className="shadow-theme-xs flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 lg:inline-flex lg:w-auto dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
                        >
                            <svg className="fill-current inline" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fillRule="evenodd" clipRule="evenodd" d="M15.0911 2.78206C14.2125 1.90338 12.7878 1.90338 11.9092 2.78206L4.57524 10.116C4.26682 10.4244 4.0547 10.8158 3.96468 11.2426L3.31231 14.3352C3.25997 14.5833 3.33653 14.841 3.51583 15.0203C3.69512 15.1996 3.95286 15.2761 4.20096 15.2238L7.29355 14.5714C7.72031 14.4814 8.11172 14.2693 8.42013 13.9609L15.7541 6.62695C16.6327 5.74827 16.6327 4.32365 15.7541 3.44497L15.0911 2.78206ZM12.9698 3.84272C13.2627 3.54982 13.7376 3.54982 14.0305 3.84272L14.6934 4.50563C14.9863 4.79852 14.9863 5.2734 14.6934 5.56629L14.044 6.21573L12.3204 4.49215L12.9698 3.84272ZM11.2597 5.55281L5.6359 11.1766C5.53309 11.2794 5.46238 11.4099 5.43238 11.5522L5.01758 13.5185L6.98394 13.1037C7.1262 13.0737 7.25666 13.003 7.35947 12.9002L12.9833 7.27639L11.2597 5.55281Z" fill=""></path>
                            </svg>
                            Edit
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                    {/* AVATAR */}
                    <div className="flex justify-start">
                        <div className="rounded-full bg-gray-200 flex items-center justify-center">
                            <div className="flex items-center gap-3">
                                <img
                                    src={customer?.avatar || "/images/default-user.png"}
                                    className="h-20 w-20 shrink-0 rounded-full"
                                    alt="avatar"
                                />
                            </div>
                        </div>
                    </div>

                    {/* DETAILS */}
                    <Info label="Name" value={customer.name} />
                    <Info label="Phone" value={`+${customer.phone_code} ${customer.phone}`} />
                    <Info label="Email address" value={customer.email} />
                    <Info label="Gender" value={customer.gender || "N/A"} />
                    <Info label="Date Of Birth" value={customer.dob || "N/A"} />
                </div>
            </div>

            {/* ADDRESS LIST */}
            <div className="mb-6 rounded-2xl border border-gray-200 p-5 lg:p-6 dark:border-gray-800">
                <div className="flex flex-col justify-between gap-5 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center dark:border-gray-800">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">Address List</h3>

                    <div className="flex items-center gap-3">

                        {/* Search */}
                        <div className="relative">
                            <span
                                className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500 dark:text-gray-400"
                            >
                                <svg
                                    className="fill-current"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M3.04199 9.37363C3.04199 5.87693 5.87735 3.04199 9.37533 3.04199C12.8733 3.04199 15.7087 5.87693 15.7087 9.37363C15.7087 12.8703 12.8733 15.7053 9.37533 15.7053C5.87735 15.7053 3.04199 12.8703 3.04199 9.37363ZM9.37533 1.54199C5.04926 1.54199 1.54199 5.04817 1.54199 9.37363C1.54199 13.6991 5.04926 17.2053 9.37533 17.2053C11.2676 17.2053 13.0032 16.5344 14.3572 15.4176L17.1773 18.238C17.4702 18.5309 17.945 18.5309 18.2379 18.238C18.5308 17.9451 18.5309 17.4703 18.238 17.1773L15.4182 14.3573C16.5367 13.0033 17.2087 11.2669 17.2087 9.37363C17.2087 5.04817 13.7014 1.54199 9.37533 1.54199Z"
                                        fill="currentColor"
                                    />
                                </svg>

                            </span>

                            <input
                                type="search"
                                value={addressSearch}
                                onChange={handleAddressSearch}
                                placeholder="Search..."
                                className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent py-2.5 pr-4 pl-11 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden xl:w-[300px] dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                            />
                        </div>
                        <Link
                            href={route('admin.address.create', customer.id)}
                            className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2.5 text-sm font-medium text-pink-800 shadow-theme-xs ring-1 ring-gray-300 transition hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03]"
                        >
                            <i className="fa-solid fa-user-plus"></i>
                            Add Address

                        </Link>

                    </div>

                </div>

                <table className="w-full table-auto">
                    <thead>
                        <tr className="border-b border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Sr No.</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Address</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Address1</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Landmark</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">State</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">City</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Address Type</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-x divide-y divide-gray-200 dark:divide-gray-800">
                        {address.length ? (
                            address.map((addr, index) => (
                                <tr key={addr.id} className="transition hover:bg-gray-50 dark:hover:bg-gray-900">
                                    <td className="px-5 py-4 whitespace-nowrap"><p className="text-sm text-gray-700 dark:text-gray-400">{index + 1}</p></td>
                                    <td className="px-5 py-4 whitespace-nowrap"><p className="text-sm text-gray-700 dark:text-gray-400"> {addr.address}</p></td>
                                    <td className="px-5 py-4 whitespace-nowrap"><p className="text-sm text-gray-700 dark:text-gray-400">{addr.address1}</p></td>
                                    <td className="px-5 py-4 whitespace-nowrap"><p className="text-sm text-gray-700 dark:text-gray-400">{addr.landmark}</p></td>
                                    <td className="px-5 py-4 whitespace-nowrap"><p className="text-sm text-gray-700 dark:text-gray-400">{addr.state}</p></td>
                                    <td className="px-5 py-4 whitespace-nowrap"><p className="text-sm text-gray-700 dark:text-gray-400">{addr.city}</p></td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium
                                                 ${addr.address_type === "Home"
                                                    ? "bg-blue-100 text-blue-600"
                                                    : addr.address_type === "Office"
                                                        ? "bg-green-100 text-green-600"
                                                        : "bg-orange-100 text-orange-600"
                                                }`}
                                        >
                                            {addr.address_type === "Home"
                                                ? "Home"
                                                : addr.address_type === "Office"
                                                    ? "Office"
                                                    : "Others"}
                                        </span>
                                    </td>

                                    <td className="px-4 py-3 text-sm">
                                        <ActionDropdown
                                            editUrl={route("admin.address.edit", {
                                                    customerId: customer.id,
                                                    id: addr.id
                                                })}
                                            viewUrl=""
                                            deleteUrl={route("admin.address.destroy", addr.id)}
                                            confirmText={`Are you sure you want to delete "${addr.address}"? This action cannot be undone.`}
                                        />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr className="transition hover:bg-gray-50 dark:hover:bg-gray-900">
                                <td colSpan="8" className="py-6 text-center text-gray-400">
                                    No address found.
                                </td>
                            </tr>
                        )}


                    </tbody>
                </table>
            </div>
            <Pagination links={address.links} meta={address} />



            {/* ORDER HISTORY */}
            <div className="mb-6 rounded-2xl border border-gray-200 p-5 lg:p-6 dark:border-gray-800">
                {/* STATS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 dark:border-gray-800">
                    <StatCard label="Total Orders" value={stats.total_orders || 0} />
                    <StatCard label="Total Amount" value={stats.total_amount || "0"} />
                    <StatCard label="Order Pending" value={stats.pending_orders || 0} />
                </div>
                <div className="flex flex-col justify-between gap-5 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center dark:border-gray-800">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                        Order History
                    </h3>

                    <div className="flex items-center gap-3">

                        {/* Search */}
                        <div className="relative">
                            <span
                                className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500 dark:text-gray-400"
                            >
                                <svg
                                    className="fill-current"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M3.04199 9.37363C3.04199 5.87693 5.87735 3.04199 9.37533 3.04199C12.8733 3.04199 15.7087 5.87693 15.7087 9.37363C15.7087 12.8703 12.8733 15.7053 9.37533 15.7053C5.87735 15.7053 3.04199 12.8703 3.04199 9.37363ZM9.37533 1.54199C5.04926 1.54199 1.54199 5.04817 1.54199 9.37363C1.54199 13.6991 5.04926 17.2053 9.37533 17.2053C11.2676 17.2053 13.0032 16.5344 14.3572 15.4176L17.1773 18.238C17.4702 18.5309 17.945 18.5309 18.2379 18.238C18.5308 17.9451 18.5309 17.4703 18.238 17.1773L15.4182 14.3573C16.5367 13.0033 17.2087 11.2669 17.2087 9.37363C17.2087 5.04817 13.7014 1.54199 9.37533 1.54199Z"
                                        fill="currentColor"
                                    />
                                </svg>

                            </span>

                            <input
                                type="search"
                                value={orderSearch}
                                onChange={handleOrderSearch}
                                placeholder="Search..."
                                className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent py-2.5 pr-4 pl-11 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden xl:w-[300px] dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                            />
                        </div>

                    </div>
                </div>

                <table className="w-full table-auto">
                    <thead>
                        <tr className="border-b border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Order Id</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Name</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Phone</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Total Amount</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Payment Mode</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Created At</th>
                            <th className="cursor-pointer px-5 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.length ? (
                            orders.map((order) => (
                                <tr key={order.id} className="border-b">
                                    <td className="py-2">{order.id}</td>
                                    <td>{order.name}</td>
                                    <td>{order.phone}</td>
                                    <td>{order.total}</td>
                                    <td>{order.payment_mode}</td>
                                    <td>{order.created_at}</td>
                                    <td>⋮</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="py-6 text-center text-gray-400">
                                    No orders found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <Pagination links={orders.links} meta={orders} />
        </>
    );
}

/* ---------- Components ---------- */

function Info({ label, value }) {
    return (
        <div>
            <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">{label}</p>
            <p className="text-sm font-medium text-gray-800 dark:text-white/90">{value}</p>
        </div>
    );
}

function StatCard({ label, value }) {
    return (
        <div className="flex items-center gap-4 p-5 bg-white rounded-xl shadow-sm">
            <div class="p-3 rounded-xl bg-indigo-100 text-indigo-600">🎫</div>
            <div>
                <p className="text-2xl font-semibold">{value}</p>
                <h2 className="text-sm text-gray-500">{label}</h2>
                </div>
        </div>
    );
}

View.layout = (page) => <AppLayout>{page}</AppLayout>;
