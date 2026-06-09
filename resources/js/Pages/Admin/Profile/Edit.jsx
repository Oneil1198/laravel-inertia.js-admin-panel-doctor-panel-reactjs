import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { useForm, router } from "@inertiajs/react";
import PhoneInput from "@/Components/input/PhoneInput";
import TextArea from "@/Components/form/input/TextArea";
import Label from "@/Components/form/Label";
import Input from "@/Components/form/input/InputField";
import { useEffect } from "react";

export default function Edit({ profile, title }) {
    const { data, setData, put, processing, errors, clearErrors } = useForm({
        name: profile.name ?? "",
        email: profile.email ?? "",
        phone_code: profile.phone_code ?? "91",
        phone: profile.phone ?? "",
        gender: profile.gender ?? "",
        address: profile.address ?? "",
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("admin.profile.update", profile.id));
    };
    const handlePhoneChange = ({ phone, full_number, country_code, dial_code }) => {
        // Set all fields at once
        setData((prev) => ({
            ...prev,
            phone,
            full_number,
            phone_code: dial_code,
            country_code,
        }));
    };

    
    return (
        <>
            <PageMeta title={title} />
            <PageBreadcrumb
                pageList="Profile"
                pageTitle="Edit Profile"
                url="/admin/profile"
                homeUrl="/admin/dashboard"
            />
            <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
                <form onSubmit={submit} className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                    {/* LEFT SIDE */}
                    <div className="xl:col-span-2 space-y-6">
                        {/* Basic Information */}
                        <div className="rounded-xl border border-gray-200 dark:border-gray-800  p-6">
                            <h3 className="text-lg font-semibold text-gray-800 lg:mb-6 dark:text-white/90">
                                Basic Information
                            </h3>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="sm:col-span-1 mb-4">
                                    <Label>
                                        Name
                                    </Label>
                                    <Input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={data.name}
                                        onChange={(e) => {
                                            setData("name", e.target.value);
                                            clearErrors("name");
                                        }}
                                        error={!!errors.name}
                                        hint={errors.name}
                                        placeholder="Enter your name"
                                    />
                                </div>
                                <div className="relative z-99999 bg-transparent">
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                        Phone <span className="text-red-500">*</span>
                                    </label>

                                    <PhoneInput
                                        value={data.phone}
                                        dialCode={data.phone_code}
                                        onChange={handlePhoneChange}
                                        error={errors.phone}
                                    />


                                    {errors.phone && (
                                        <p className="mt-1 text-theme-xs text-error-500">{errors.phone}</p>
                                    )}
                                </div>

                                <div className="sm:col-span-1 mb-4">
                                    <Label>
                                        Email
                                    </Label>
                                    <Input
                                        type="text"
                                        id="email"
                                        name="email"
                                        value={data.email}
                                        onChange={(e) => {
                                            setData("email", e.target.value);
                                            clearErrors("email");
                                        }}
                                        error={!!errors.email}
                                        hint={errors.email}
                                        placeholder="Enter your email"
                                        disabled
                                    />
                                </div>


                                <Select
                                    label="Gender"
                                    value={data.gender}
                                    onChange={(e) => {
                                        setData("gender", e.target.value);
                                        clearErrors("gender");
                                    }}
                                    error={errors.gender}
                                >
                                    <option value="">Select Gender</option>
                                    <option value="1">Male</option>
                                    <option value="2">Female</option>
                                    <option value="3">Other</option>
                                </Select>

                                <div className="sm:col-span-1 mb-4">
                                    <Label>
                                        Address
                                    </Label>
                                    <TextArea
                                        type="text"
                                        id="address"
                                        name="address"
                                        required
                                        value={data.address}   // ✅ missing — add this
                                        onChange={(value) => {
                                            setData("address", value);
                                            clearErrors("address");
                                        }}
                                        error={!!errors.address}
                                        hint={errors.address}
                                        placeholder="Enter your address"
                                    />
                                </div>

                            </div>
                        </div>

                        {/* Address Information */}

                    </div>

                    {/* RIGHT SIDE */}
                    <div className="space-y-6">
                        <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                            <div className="rounded-xl  p-6">
                                <h3 className="mb-4 text-sm font-semibold text-gray-800 lg:mb-6 dark:text-white/90 ">
                                    Quick Actions
                                </h3>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="mb-3 w-full rounded-lg bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-700 disabled:opacity-50"
                                >
                                    Update Profile
                                </button>

                                <button
                                    type="button"
                                    onClick={() => router.visit(route("admin.profile"))}
                                    className="w-full rounded-lg border px-4 py-2 text-sm text-gray-700 dark:text-gray-400"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
}

/* ---------- Reusable Components ---------- */


function Select({ label, error, children, ...props }) {
    return (
        <div className="relative z-20 bg-transparent">
            <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">{label}</label>
            <select
                {...props}
                className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
            >
                {children}
            </select>
            <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-700 dark:text-gray-400 mt-3">
                <svg
                    className="stroke-current"
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </span>

            {error && <p className="mt-1 text-theme-xs text-error-500">{error}</p>}
        </div>
    );
}

function Radio({ label, checked, onChange }) {
    return (
        <label className="flex items-center gap-2 text-sm">
            <input type="radio" checked={checked} onChange={onChange} />
            {label}
        </label>
    );
}

Edit.layout = (page) => <AppLayout>{page}</AppLayout>;
