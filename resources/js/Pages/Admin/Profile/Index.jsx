import PageBreadcrumb from "@/Components/common/PageBreadCrumb";
import UserInfoCard from "@/Components/UserProfile/UserInfoCard";
import UserAddressCard from "@/Components/UserProfile/UserAddressCard";
import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";

export default function Index({profile}) {
  return (
    <>
      <PageMeta
        title="Profile"
        description="This is React.js Profile Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Profile" />
      <div className="">
        <div className="space-y-6">

          <UserInfoCard userInfo={profile} />

        </div>
      </div>
    </>
  );
}
Index.layout = (page) => <AppLayout>{page}</AppLayout>;
