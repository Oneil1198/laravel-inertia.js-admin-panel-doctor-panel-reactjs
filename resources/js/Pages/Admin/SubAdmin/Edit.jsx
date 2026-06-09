import { useState } from "react";
import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { useForm, router } from "@inertiajs/react";
import { route } from "ziggy-js";
import Label from "@/Components/form/Label";
import Input from "@/Components/form/input/InputField";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "@/icons";

export default function Edit({user}) {
  const { data, setData, put, processing, errors, reset, clearErrors } = useForm({
    name:user.name     ?? "",
    email:user.email    ?? "",
    password: "",
    confirm_password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

   const submit = (e) => {
          console.log('dataa++',data);
          e.preventDefault();
          put(route("admin.sub-admin.update",user));
      };



  return (
    <>
      <PageMeta title="Edit Sub Admin" />
      <PageBreadcrumb
        pageList="Sub Admin"
        pageTitle="Edit Sub Admin"
        url={`/admin/sub-admin/list`}
        homeUrl="/admin/dashboard"
      />

      <form onSubmit={submit} className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* LEFT SIDE */}
        <div className="xl:col-span-2 space-y-6">
          <div className="rounded-xl shadow-sm border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] p-6">
            <h3 className="mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">
              Basic Information
            </h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="sm:col-span-1">
                <Label>
                  Name<span className="text-error-500">*</span>
                </Label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={data.name}
                  onChange={(e) => {
                    setData("name", e.target.value);
                    clearErrors("name");
                  }}
                  error={!!errors.name}
                  hint={errors.name}
                  placeholder="Enter your first name"
                />
              </div>
              <div className="sm:col-span-1">
                <Label>
                  Email<span className="text-error-500">*</span>
                </Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={data.email}
                  onChange={(e) => {
                    setData("email", e.target.value);
                    clearErrors("email");
                  }}
                  error={!!errors.email}
                  hint={errors.email}
                  placeholder="Enter your email"
                />
              </div>


              <div>
                <Label>
                  Password<span className="text-error-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    placeholder="Enter your password"
                    value={data.password}
                    onChange={(e) => {
                      setData("password", e.target.value);
                      clearErrors("password");
                    }}
                    error={!!errors.password}
                    hint={errors.password}
                    type={showPassword ? "text" : "password"}
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                  >
                    {showPassword ? (
                      <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                    ) : (
                      <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                    )}
                  </span>
                </div>
              </div>
              <div>
                <Label>
                  Confirm Password<span className="text-error-500">*</span>
                </Label>
                <div className="relative">
                  <Input
                    placeholder="Enter your confirm password"
                    value={data.confirm_password}
                    onChange={(e) => {
                      setData("confirm_password", e.target.value);
                      clearErrors("confirm_password");
                    }}
                    error={!!errors.confirm_password}
                    hint={errors.confirm_password}
                    type={showConfirmPassword ? "text" : "password"}
                  />
                  <span
                    onClick={() => setShowPassword(!showConfirmPassword)}
                    className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                  >
                    {showConfirmPassword ? (
                      <EyeIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                    ) : (
                      <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400 size-5" />
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">
          <div className="rounded-xl shadow-sm border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] p-6">
            <div className="rounded-xl border p-6">
              <h3 className="mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">
                Quick Actions
              </h3>

              <button
                type="submit"
                disabled={processing}
                className="mb-3 w-full rounded-lg bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-700 disabled:opacity-50"
              >
                {processing ? "Updating..." : "Update Sub Admin"}
              </button>

              <button
                type="button"
                onClick={() => router.visit(route("admin.sub-admin.index"))}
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
