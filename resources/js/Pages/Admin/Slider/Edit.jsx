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

export default function Edit({slider}) {
    const { data, setData, put, processing, errors, clearErrors } = useForm({
        image: null,
        layer1:slider.layer1,
        layer2: slider.layer2,
        layer3: slider.layer3,
        color: slider.color || "#000000",
        status: slider.status
    });

    const [preview, setPreview] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        put(route("admin.sliders.update",slider.id));
    };

    return (
        <>
            <PageMeta title="Create Slider" />
            <PageBreadcrumb
                pageList="Sliders"
                pageTitle="Create New Slider"
                url="/admin/sliders"
                homeUrl="/admin/dashboard"
            />

            <form onSubmit={submit} className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                {/* LEFT SIDE */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="rounded-xl shadow-sm border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] p-6">
                        <h3 className="mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">
                            Slider Information
                        </h3>

                        {/* Layer 1 */}
                        <div className="mb-4">
                            <Label>Layer 1</Label>
                            <Input
                                type="text"
                                id="layer1"
                                name="layer1"
                                value={data.layer1}
                                onChange={(e) => {
                                    setData("layer1", e.target.value);
                                    clearErrors("layer1");
                                }}
                                error={!!errors.layer1}
                                hint={errors.layer1}
                                placeholder="Enter layer 1 text"
                            />
                        </div>

                        {/* Layer 2 */}
                        <div className="mb-4">
                            <Label>Layer 2</Label>
                            <Input
                                type="text"
                                id="layer2"
                                name="layer2"
                                value={data.layer2}
                                onChange={(e) => {
                                    setData("layer2", e.target.value);
                                    clearErrors("layer2");
                                }}
                                error={!!errors.layer2}
                                hint={errors.layer2}
                                placeholder="Enter layer 2 text"
                            />
                        </div>

                        {/* Layer 3 */}
                        <div className="mb-4">
                            <Label>Layer 3</Label>
                            <Input
                                type="text"
                                id="layer3"
                                name="layer3"
                                value={data.layer3}
                                onChange={(e) => {
                                    setData("layer3", e.target.value);
                                    clearErrors("layer3");
                                }}
                                error={!!errors.layer3}
                                hint={errors.layer3}
                                placeholder="Enter layer 3 text"
                            />
                        </div>

                        {/* Color + Order — side by side */}
                        <div className="grid grid-cols-1 sm:grid-cols-1 gap-4 mb-4">
                            {/* Color */}
                            <div>
                                <Label>Color</Label>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="color"
                                        id="color"
                                        name="color"
                                        value={data.color}
                                        onChange={(e) => {
                                            setData("color", e.target.value);
                                            clearErrors("color");
                                        }}
                                        className="h-11 w-14 cursor-pointer rounded-lg border border-gray-300 bg-white p-1 dark:border-gray-700 dark:bg-gray-900"
                                    />
                                    <Input
                                        type="text"
                                        id="color_hex"
                                        name="color_hex"
                                        value={data.color}
                                        onChange={(e) => {
                                            setData("color", e.target.value);
                                            clearErrors("color");
                                        }}
                                        error={!!errors.color}
                                        hint={errors.color}
                                        placeholder="#000000"
                                    />
                                </div>
                            </div>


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
                        title="Slider Image"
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
                                Update Slider
                            </button>

                            <button
                                type="button"
                                onClick={() => router.visit(route("admin.sliders.index"))}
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

Edit.layout = (page) => <AppLayout>{page}</AppLayout>;
