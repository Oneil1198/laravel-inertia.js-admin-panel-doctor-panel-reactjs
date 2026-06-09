import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { useForm, router } from "@inertiajs/react";
import { route } from "ziggy-js";
import { useState } from "react";
import ImageUpload from "@/Components/ImageUpload";
import Label from "@/Components/form/Label";
import Input from "@/Components/form/input/InputField";
import ToggleSwitch from "@/Components/input/ToggleSwitch";

export default function Create() {
    const { data, setData, post, processing, errors, clearErrors } = useForm({
        image: null,
        title: "",
        title_other: "",
        status: true,
    });

    const [preview, setPreview] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.service.store"));
    };

    return (
        <>
            <PageMeta title="Create Service" />
            <PageBreadcrumb
                pageList="Services"
                pageTitle="Create New Service"
                url="/admin/services"
                homeUrl="/admin/dashboard"
            />

            <form onSubmit={submit} className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* LEFT SIDE */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="rounded-xl shadow-sm border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] p-6">
                        <h3 className="mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">
                            Service Information
                        </h3>

                        {/* Layer 1 */}
                        <div className="mb-4">
                            <Label>Title (India)</Label>
                            <Input
                                type="text"
                                id="title"
                                name="title"
                                value={data.title}
                                onChange={(e) => {
                                    setData("title", e.target.value);
                                    clearErrors("title");
                                }}
                                error={!!errors.title}
                                hint={errors.title}
                                placeholder="Enter title"
                            />
                        </div>

                        <div className="mb-4">
                            <Label>Title (Other Country)</Label>
                            <Input
                                type="text"
                                id="title_other"
                                name="title_other"
                                value={data.title_other}
                                onChange={(e) => {
                                    setData("title_other", e.target.value);
                                    clearErrors("title_other");
                                }}
                                error={!!errors.title_other}
                                hint={errors.title_other}
                                placeholder="Enter title other"
                            />
                        </div>



                        {/* Status */}
                        <div className="mb-2">
                            <Label>Status</Label>
                            <div className="mt-2 flex items-center gap-3">
                                <ToggleSwitch
                                    value={data.status}
                                    onChange={(val) => setData("status", val)}
                                />

                            </div>
                            {errors.status && (
                                <p className="mt-1 text-xs text-red-500">{errors.status}</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="space-y-6">
                    {/* Image Upload */}
                    <ImageUpload
                        title="service Image"
                        preview={preview}
                        onChange={(e) => {
                            if (e.target.files?.[0]) {
                                setPreview(URL.createObjectURL(e.target.files[0]));
                                setData("image", e.target.files[0]);
                            }
                        }}
                    />

                    {/* Quick Actions */}
                    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                        <div className="rounded-xl p-6">
                            <h3 className="mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">
                                Quick Actions
                            </h3>

                            <button
                                type="submit"
                                disabled={processing}
                                className="mb-3 w-full rounded-lg bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-700 disabled:opacity-50"
                            >
                                Save New service
                            </button>

                            <button
                                type="button"
                                onClick={() => router.visit(route("admin.service.index"))}
                                className="w-full rounded-lg border px-4 py-2 text-sm text-gray-700 dark:text-gray-400"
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

Create.layout = (page) => <AppLayout>{page}</AppLayout>;
