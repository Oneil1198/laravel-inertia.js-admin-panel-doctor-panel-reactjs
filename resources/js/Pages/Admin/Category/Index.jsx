import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { router, usePage, Link } from "@inertiajs/react";
import { useState, ChangeEvent } from "react";
import { route } from "ziggy-js";
import Pagination from "@/Components/Pagination";
import ActionDropdown from "@/Components/ActionDropdown";
import ToggleSwitch from "@/Components/input/ToggleSwitch";
import { successAlert, errorAlert, confirmAlert } from "@/utils/alert";
import {
    SearchIcon
} from "@/icons";

export default function Index({ title, category, filters }) {

  const [search, setSearch] = useState(filters?.search || "");
  const [activeTab, setActiveTab] = useState("All");

  const applyFilters = (params = {}) => {
    router.get(
      route("admin.categories.index"),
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

  const handleSearch = (e) => {
    setSearch(e.target.value);
    applyFilters({ search: e.target.value });
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    const status = tab.toLowerCase();
    applyFilters({ status: status });
  };

  const handleToggleClick = async (id, newStatus) => {
    const confirmed = await confirmAlert({
      title: "Change Status?",
      text: "Do you want to update category status?",
      confirmText: "Yes, change it!"
    });

    if (!confirmed) return;

    router.post(route("admin.categories.toggle", id), {
      status: newStatus,
    });
  };
   const handleMenuToggleClick = async (id, newStatus) => {
    const confirmed = await confirmAlert({
      title: "Change Status?",
      text: "Do you want to update category menu?",
      confirmText: "Yes, change it!"
    });

    if (!confirmed) return;

    router.post(route("admin.categories.toggle_menu", id), {
      status: newStatus,
    });
  };


  const handleDelete = async (id, name) => {
    const confirmed = await confirmAlert({
      title: "Delete Category?",
      text: `Are you sure you want to delete "${name}"?`,
      confirmText: "Yes, Delete",
    });

    if (!confirmed) return;

    router.delete(route("admin.categories.destroy", id), {
      preserveScroll: true,
      onSuccess: () => toastAlert("Category Deleted"),
    });
  };


  return (
    <>
      <PageMeta
        title={title}
        description="This is React.js Ecommerce Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle={title} homeUrl="/admin/dashboard" />

      <div className="">
        <div className="space-y-6">
          <div className="rounded-xl shadow-sm border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-1 p-5 border-b">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">{title}</h3>
                <p className="text-sm text-gray-500">
                  Your most recent categories list
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  className="shadow-theme-xs inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-gray-700 ring-1 ring-gray-300 transition hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03]"
                >
                  Export
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M16.667 13.3333V15.4166C16.667 16.1069 16.1074 16.6666 15.417 16.6666H4.58295C3.89259 16.6666 3.33295 16.1069 3.33295 15.4166V13.3333M10.0013 13.3333L10.0013 3.33325M6.14547 9.47942L9.99951 13.331L13.8538 9.47942"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <Link
                  href={route("admin.categories.create")}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2.5 text-sm font-medium text-pink-800 shadow-theme-xs ring-1 ring-gray-300 transition hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03]"
                >
                  <i className="fa-solid fa-user-plus"></i>
                  Add New Category
                </Link>
              </div>
            </div>
            <div className="border-b border-gray-200 px-5 py-4 dark:border-gray-800">
              <div className="flex items-end justify-end gap-3">
                {/* Tabs */}
                <div className="flex bg-gray-100 rounded-lg p-1 dark:bg-gray-900 border-gray-200">
                  {["All", "Inactive", "Active"].map((tab) => (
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
                    <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">ID</p></th>
                    <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Title</p></th>
                    <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Parent</p></th>
                    <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Show in Menu</p></th>
                    <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Status</p></th>
                    <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Created At</p></th>
                    <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Action</p></th>
                  </tr>
                </thead>

                <tbody>
                  {category.data.length > 0 ? (category.data.map((blog, index) => (
                    <tr key={blog.id} className="border-b">
                      <td className="px-4 py-3 whitespace-nowrap"><p className="text-sm text-gray-700 dark:text-gray-400">#{category.from + index}</p></td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <p className="font-medium">{blog.name}</p>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap"><p className="text-sm text-gray-700 dark:text-gray-400">{blog?.parent?.name ?? "--"}</p></td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <ToggleSwitch
                          key={blog.id}
                          value={blog.show_in_menu}
                          onChange={(newValue) => handleMenuToggleClick(blog.id, newValue)}
                        />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <ToggleSwitch
                          key={blog.id}
                          value={blog.status}
                          onChange={(newValue) => handleToggleClick(blog.id, newValue)}
                        />
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap"><p className="text-sm text-gray-700 dark:text-gray-400">{blog.created_at_formatted}</p></td>
                      <td className="px-4 py-3 text-sm">
                        <ActionDropdown
                          editUrl={route("admin.categories.edit", blog.id)}
                          viewUrl={route("admin.categories.view", blog.id)}
                          deleteUrl={route("admin.categories.destroy", blog.id)}
                          confirmText={`Are you sure you want to delete "${blog.name}"?`}
                        />
                      </td>
                    </tr>
                  ))
                  ) : (
                    <tr>
                      <td colSpan={8} className="p-4 text-center text-gray-500">
                        No categories records found
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>
            <Pagination links={category.links} meta={category} />
          </div>
        </div>
      </div>
    </>
  );
}

Index.layout = (page) => <AppLayout>{page}</AppLayout>;
