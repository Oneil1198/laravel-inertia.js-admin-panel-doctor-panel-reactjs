import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { useForm, router, Link } from "@inertiajs/react";
import { route } from "ziggy-js";
import IntlTelInput from 'react-intl-tel-input-2';
import 'react-intl-tel-input-2/dist/main.scss';
import { useState } from 'react';
import ImageUpload from '@/Components/ImageUpload';
import { TagsInput } from '@/Components/TagsInput';
import SeoInformation from "@/Components/SeoInformation";
import CkEditorInput from '@/Components/input/CkEditorInput';
import MultiSelectInput from "@/Components/input/MultiSelectInput";
import Text from "@/Components/input/Text";
import CheckboxInput from "@/Components/input/CheckboxInput";
import SelectInput from "@/Components/input/SelectInput";

export default function Create({ title, page }) {
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        name: '',
        parent_category: '',
        description: '',
        show_in_menu: '',
        image: null,
        meta_title: '',
        meta_description: '',
        meta_keywords: '',
    });

    const [preview, setPreview] = useState(null);

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.categories.store"));
    };

    const categoryOptions = [
        { id: 1, name: "Technology" },
        { id: 2, name: "Business" },
        { id: 3, name: "Automobile" },
    ];


    return (
        <>
            <PageMeta title={title} />
            <PageBreadcrumb
                pageList={page}
                pageTitle={title}
                url={`/admin/categories`}
                homeUrl="/admin/dashboard"
            />

            <form onSubmit={submit} className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                {/* LEFT SIDE */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="rounded-xl border bg-white p-6">
                        <h3 className="mb-4 text-sm font-semibold text-gray-800">Blog Information</h3>


                        {/* Landmark */}
                        <Text
                            label="Name"
                            required
                            value={data.name}
                            placeholder="Enter name"
                            onChange={(e) => {
                                setData("name", e.target.value);
                                clearErrors("name");
                            }}
                            error={errors.name}
                        />
                        <SelectInput
                            label="Parent Category"
                            value={data.category}
                            onChange={(value) => setData("category", value)}
                            error={errors.category}
                            options={categoryOptions}
                        />
                       
                        <CkEditorInput
                            label="Description"
                            required
                            value={data.description}
                            onChange={(value) => {
                                setData('description', value);
                                clearErrors('description');
                            }}
                            error={errors.description}
                        />
                        <CheckboxInput
                            label="Types"
                            description="Show in Menu"
                            checked={data.show_in_menu}
                            onChange={(value) => setData("show_in_menu", value)}
                        />
                    </div>

                    <SeoInformation
                        data={data}
                        setData={setData}
                        errors={errors}
                    />

                </div>

                {/* RIGHT SIDE */}
                <div className="space-y-6">
                    <ImageUpload
                        title="Category Image"
                        preview={preview}
                        onChange={(e) => {
                            setPreview(URL.createObjectURL(e.target.files[0]));
                            setData('image', e.target.files[0]);
                        }}
                    />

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
                                Save New category
                            </button>

                            <button
                                type="button"
                                onClick={() => router.visit(route("admin.drivers.index"))}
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


Create.layout = (page) => <AppLayout>{page}</AppLayout>;
