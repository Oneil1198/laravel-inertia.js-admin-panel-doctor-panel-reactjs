import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import { useForm, router } from "@inertiajs/react";
import PhoneInput from "@/Components/input/PhoneInput";
import Label from "@/Components/form/Label";
import TextArea from "@/Components/form/input/TextArea";
import Select from "@/Components/form/Select";
import Input from "@/Components/form/input/InputField";

export default function Edit({ user,salutationList, clinicalList }) {
  const { data, setData, put, processing, errors, clearErrors } = useForm({
    salutations_id:          String(user.salutations_id ?? ""),
    name:                    user.name ?? "",
    practice_name:           user.practice_name ?? "",
    clinical_speciality_id:  String(user.clinical_speciality_id ?? ""),
    phone_code:              user.phone_code ?? "",
    phone:                   user.phone ?? "",
    country_code:            user.country_code ?? "",
    email:                   user.email ?? "",
    address:                 user.address ?? "",
    zip_code:                user.pincode ?? "",
    country:                 user.country ?? "",
  });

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

  const submit = (e) => {
    e.preventDefault();
    put(route("admin.doctors.update",user.id), {
      onSuccess: () => reset(),
    });
  };

  return (
    <>
      <PageMeta title="Edit Doctor" />
      <PageBreadcrumb
        pageList="Doctors"
        pageTitle="Edit Doctor"
        url="/admin/doctors/list"
        homeUrl="/admin/dashboard"
      />

      <form onSubmit={submit} className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* LEFT SIDE */}
        <div className="xl:col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="rounded-xl shadow-sm border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] p-6">
            <h3 className="mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">
              Basic Information
            </h3>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
              <Select
                label="Salutation"
                placeholder="Select"
                error={errors.salutations}
                defaultValue={String(data.salutations)}
                options={salutationList.map((item) => ({
                  value: String(item.id),
                  label: item.title,
                }))}
                onChange={(value) => {
                  setData("salutations", value);
                  clearErrors("salutations");
                }}
              />
              <Input
                label="Name"
                required
                id="name"
                value={data.name}
                error={!!errors.name}
                hint={errors.name}
                onChange={(e) => {setData("name", e.target.value);clearErrors("name")}}
              />
              <Input
                label="Practice Name"
                id="Practice Name"
                value={data.practice_name}
                error={!!errors.practice_name}
                hint={errors.practice_name}
                onChange={(e) => {setData("practice_name", e.target.value);clearErrors("practice_name")}}
              />
              <Select
                label="Clinical Speciality"
                placeholder="Select"
                error={errors.clinical_speciality_id }
                defaultValue={String(data.clinical_speciality_id)}
                options={clinicalList.map((item) => ({
                  value: String(item.id),
                  label: item.title,
                }))}
                onChange={(value) => {
                  setData("clinical_speciality_id", value);
                  clearErrors("clinical_speciality_id");
                }}
              />
              <div className="relative z-99999 bg-transparent">
                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                  Phone 
                </label>

                <PhoneInput
                  value={data.phone}
                  onChange={handlePhoneChange}
                  error={errors.phone}
                />


                {errors.phone && (
                  <p className="mt-1 text-theme-xs text-error-500">{errors.phone}</p>
                )}
              </div>

              <Input
                label="Email"
                required
                type="email"
                id="email"
                value={data.email}
                error={!!errors.email}
                hint={errors.email}
                onChange={(e) => {setData("email", e.target.value);clearErrors("email")}}
              />



            </div>
            <div className="sm:col-span-1 mb-4">
              <Label>
                Address<span className="text-error-500">*</span>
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
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
              <Select
                label="Country"
                placeholder="Select Country"
                error={errors.country}
                defaultValue={String(data.country)}
                options={[
                  { value: "India", label: "India" },
                  { value: "Others", label: "Other" },
                ]}
                onChange={(value) => {
                  setData("country", value);
                  clearErrors("country");
                }}
              />

              <Input
                label="Zip Code"
                id="zip_code"
                value={data.zip_code}
                onChange={(e) => {setData("zip_code", e.target.value);clearErrors("zip_code")}}
              />
            </div>

          </div>


        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
            <div className="rounded-xl border p-6">
              <h3 className="mb-4 text-sm font-medium text-gray-700 dark:text-gray-400">
                Quick Actions
              </h3>

              <button
                type="submit"
                disabled={processing}
                className="mb-3 w-full rounded-lg bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-700 disabled:opacity-50"
              >
                Edit Doctor
              </button>

              <button
                type="button"
                onClick={() => router.visit(route("admin.doctors.index"))}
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
