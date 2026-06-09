import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { route } from "ziggy-js";
import Pagination from "@/Components/Pagination";
import ActionDropdown from "@/Components/ActionDropdown";
import {
    SearchIcon,
    TicketIcon,
     PendingTicketIcon,
    SolveTicketIcon,
    CloseIcon
} from "@/icons";

export default function Index({ title, tickets, filters, totalTickets,
    solvedTickets,
    pendingTickets,rejectedTickets }) {
    const [search, setSearch] = useState(filters?.search || "");
    const [activeTab, setActiveTab] = useState("All");

    const applyFilters = (params = {}) => {
        router.get(
            route("admin.support-tickets.index"),
            {
                search,
                status: activeTab,
                ...params,
            },
            {
                preserveState: true,
                replace: true,
            }
        );
    };
    /* ---------------- SEARCH ---------------- */
    const handleSearch = (e) => {
        setSearch(e.target.value);
        applyFilters({ search: e.target.value });
    };

    const handleTabChange = (tab) => {
        console.log(tab);
        setActiveTab(tab);
        const status = tab.toLowerCase();
        console.log(status);
        applyFilters({ status: status });
    };
    /* ---------------- STATS ---------------- */
    const stats = [
        { label: "Total tickets", value: totalTickets, color: "bg-brand-500/10 text-brand-500 inline-flex h-14 w-14 items-center justify-center rounded-xl",icon:<TicketIcon/> },
        { label: "Pending tickets", value: pendingTickets, color: "bg-warning-500/10 text-warning-500 inline-flex h-14 w-14 items-center justify-center rounded-xl",icon:<PendingTicketIcon/> },
        { label: "Solved tickets", value: solvedTickets, color: "bg-success-500/10 text-success-500 inline-flex h-14 w-14 items-center justify-center rounded-xl",icon:<SolveTicketIcon/> },
        { label: "Rejected tickets", value: rejectedTickets, color: "bg-pink-500/10 text-pink-500 inline-flex h-14 w-14 items-center justify-center rounded-xl",icon:<CloseIcon/> },
    ];

    return (
        <>
            <PageMeta title={title} />
            <PageBreadcrumb pageTitle="Support Tickets" url="/admin/dashboard" />

            {/* Stats */}
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                {stats.map(({ label, value, color, icon }) => (
                    <article key={label} className="flex gap-5 rounded-xl border border-gray-200 bg-white p-4 shadow-xs dark:border-gray-800 dark:bg-white/[0.03]">
                        <div className={`${color}`}>
                        {icon}
                        </div>
                        <div className="flex-1">
                            <h2 className="text-title-xs mb-1 font-semibold text-gray-800 dark:text-white/90">{value}</h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
                        </div>
                    </article>
                ))}
            </div>

            {/* Tickets */}
            <div className="bg-white rounded-xl shadow-sm  bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 p-5 border-b">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-white/90">Support Tickets</h2>
                        <p className="text-sm text-gray-500">
                            Your most recent support tickets list
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Tabs */}
                        <div className="flex bg-gray-100 rounded-lg p-1 dark:bg-gray-900 border-gray-200">
                            {["All", "Solved", "Pending","Rejected"].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => handleTabChange(tab)}
                                    className={`px-4 py-1.5 text-sm rounded-md ${activeTab === tab
                                        ? "bg-white shadow font-medium"
                                        : "text-gray-500"
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>


                        {/* Search */}
                        <div className="relative">
                            <span
                                className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500 dark:text-gray-400"
                            >
                                <SearchIcon />
                            </span>

                            <input
                                type="search"
                                value={search}
                                onChange={handleSearch}
                                placeholder="Search..."
                                className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent py-2.5 pr-4 pl-11 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden xl:w-[300px] dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                            />
                        </div>


                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead className="text-gray-500 border-b">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Ticket ID</p></th>
                                <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Requested By</p></th>
                                <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Subject</p></th>
                                <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Create Date</p></th>
                                <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Status</p></th>
                                <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Action</p></th>
                            </tr>
                        </thead>

                        <tbody>
                            {tickets.data.length > 0 ? (tickets.data.map((ticket) => (
                                <tr key={ticket.id} className="border-b">
                                    <td className="px-4 py-3 whitespace-nowrap"><p className="text-sm text-gray-700 dark:text-gray-400">#{ticket.ticket_id}</p></td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <p className="font-medium">{ticket.name}</p>
                                        <p className="text-gray-500">{ticket.email}</p>
                                    </td>
                                    <td className="px-4 py-3 whitespace-nowrap"><p className="text-sm text-gray-700 dark:text-gray-400">{ticket.subject}</p></td>
                                    <td className="px-4 py-3 whitespace-nowrap"><p className="text-sm text-gray-700 dark:text-gray-400">{ticket.created_at_formatted}</p></td>
                                    <td className="px-4 py-3 whitespace-nowrap">
                                        <span
                                            className={` text-theme-xs rounded-full px-2 py-0.5 font-medium ${ticket.status === "solved"
                                                ? "bg-green-100 text-green-600 dark:bg-success-500/15 text-success-700 dark:text-success-500 "
                                                : "bg-warning-50 dark:bg-warning-500/15 text-warning-600 dark:text-warning-500"
                                                }`}
                                        >
                                            {ticket.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-sm">
                                        <ActionDropdown
                                            editUrl=""
                                            viewUrl={route("admin.support-tickets.view", ticket.id)}
                                            deleteUrl={route("admin.support-tickets.destroy", ticket.id)}
                                            confirmText={`Are you sure you want to delete "${ticket.subject}"? This action cannot be undone.`}
                                        />
                                    </td>
                                </tr>
                            ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="p-4 text-center text-gray-500">
                                        No support tickets found
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>
                <Pagination links={tickets.links} meta={tickets} />
            </div>
        </>
    );
}

Index.layout = (page) => <AppLayout>{page}</AppLayout>;
