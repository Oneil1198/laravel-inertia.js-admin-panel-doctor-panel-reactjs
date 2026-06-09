import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { router, usePage, Link } from "@inertiajs/react";
import { useState, ChangeEvent, useEffect } from "react";
import { route } from "ziggy-js";
import Pagination from "@/Components/Pagination";
import ActionDropdown from "@/Components/ActionDropdown";
import ToggleSwitch from "@/Components/input/ToggleSwitch";
import { successAlert, errorAlert, confirmAlert } from "@/utils/alert";
import {
    DndContext,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";
import {
    arrayMove,
    SortableContext,
    useSortable,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
    SearchIcon,
    ExportIcon
} from "@/icons";


//  Sortable Row Component
function SortableRow({ testimonial, index, from, handleToggleClick }) {
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
        useSortable({ id: testimonial.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
        background: isDragging ? "#f0f9ff" : undefined,
    };

    return (
        <tr ref={setNodeRef} style={style} className="border-b">
            {/* Drag Handle */}


            <td className="px-4 py-3 whitespace-nowrap">
                <span
                    {...attributes}
                    {...listeners}
                    className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600"
                    title="Drag to reorder"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
                    </svg>
                </span>
                <span className="text-sm text-gray-700 dark:text-gray-400">#{from + index}</span>
            </td>

            <td className="px-4 py-3 whitespace-nowrap">
                {testimonial.image ? (
                    <img
                        src={`/storage/${testimonial.image}`}
                        alt="testimonial"
                        className="h-10 w-16 rounded object-cover"
                    />
                ) : (
                    <span className="text-gray-400 text-xs">No image</span>
                )}
            </td>

            <td className="px-4 py-3 whitespace-nowrap">
                <p className="text-sm text-gray-700 dark:text-gray-400">{testimonial.name ?? "—"}</p>
            </td>
            <td className="px-4 py-3 whitespace-nowrap">
                <p className="text-sm text-gray-700 dark:text-gray-400">{testimonial.content ?? "—"}</p>
            </td>
            <td className="px-4 py-3 whitespace-nowrap">
                <ToggleSwitch
                    key={testimonial.id}
                    value={testimonial.status}
                    onChange={(newValue) => handleToggleClick(testimonial.id, newValue)}
                />
            </td>



            <td className="px-4 py-3 whitespace-nowrap">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-400">{testimonial.order}</p>
            </td>

            <td className="px-4 py-3 text-sm">
                <ActionDropdown
                    editUrl={route("admin.testimonial.edit", testimonial.id)}
                    deleteUrl={route("admin.testimonial.destroy", testimonial.id)}
                    confirmText={`Are you sure you want to delete this slider? This action cannot be undone.`}
                />
            </td>
        </tr>
    );
}



export default function Index({ title, testimonial, filters }) {

    const [search, setSearch] = useState(filters?.search || "");
    const [activeTab, setActiveTab] = useState("All");
    const sensors = useSensors(useSensor(PointerSensor));
    const [items, setItems] = useState(testimonial.data);

    useEffect(() => {
        setItems(testimonial.data);
    }, [testimonial.data]);

    const applyFilters = (params = {}) => {
        router.get(
            route("admin.testimonial.index"),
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
            text: "Do you want to update testimonial status?",
            confirmText: "Yes, change it!"
        });

        if (!confirmed) return;

        router.post(route("admin.testimonial.toggle", id), {
            status: newStatus,

        });
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (!over || active.id === over.id) return;

        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        const reordered = arrayMove(items, oldIndex, newIndex);

        setItems(reordered);

        // Send new order to backend
        router.post(
            route("admin.testimonial.reorder"),
            {
                order: reordered.map((item, index) => ({
                    id: item.id,
                    order: index + 1,
                })),
            }
        );
    };


    return (
        <>
            <PageMeta
                title={title}
                description="This is React.js Ecommerce Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
            />
            <PageBreadcrumb pageTitle="All Testimonials" homeUrl="/admin/dashboard" />

            <div className="">
                <div className="space-y-6">
                    <div className="rounded-xl shadow-sm border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                        {/* Header */}
                        <div className="flex flex-wrap items-center justify-between gap-1 p-5 border-b">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">All Testimonials</h3>
                                <p className="text-sm text-gray-500">
                                    Your most recent testimonials list
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <button
                                    className="shadow-theme-xs inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-gray-700 ring-1 ring-gray-300 transition hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03]"
                                >
                                    Export
                                    <ExportIcon />
                                </button>

                                <Link
                                    href={route("admin.testimonial.create")}
                                    className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2.5 text-sm font-medium text-pink-800 shadow-theme-xs ring-1 ring-gray-300 transition hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03]"
                                >
                                    <i className="fa-solid fa-user-plus"></i>
                                    Add New Testimonial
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
                        <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragEnd={handleDragEnd}
                        >
                            <div className="max-w-full overflow-x-auto grid grid-cols-12 border-t border-gray-200 dark:border-gray-800">
                                <table className="min-w-[1102px]  ">
                                    <thead className="text-gray-500 border-b">
                                        <tr>
                                            <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">ID</p></th>
                                            <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Image</p></th>
                                            <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Name</p></th>
                                            <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Content</p></th>
                                            <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Status</p></th>
                                            <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Order</p></th>
                                            <th className="px-4 py-3 text-left text-xs font-medium whitespace-nowrap text-gray-700 dark:text-gray-400"><p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Action</p></th>
                                        </tr>
                                    </thead>



                                    <SortableContext
                                        items={items.map((i) => i.id)}
                                        strategy={verticalListSortingStrategy}
                                    >
                                        <tbody>
                                            {items.length > 0 ? (
                                                items.map((sortableRow, index) => (
                                                    <SortableRow
                                                        key={sortableRow.id}
                                                        testimonial={sortableRow}    // ← correct prop name
                                                        index={index}
                                                        from={testimonial.from}
                                                        handleToggleClick={handleToggleClick}
                                                    />
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan={7} className="p-4 text-center text-gray-500">
                                                        No testimonials found
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </SortableContext>

                                </table>
                            </div>
                        </DndContext>
                        <Pagination links={testimonial.links} meta={testimonial} />
                    </div>
                </div>
            </div>
        </>
    );
}

Index.layout = (page) => <AppLayout>{page}</AppLayout>;
