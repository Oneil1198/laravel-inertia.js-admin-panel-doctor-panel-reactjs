import ComponentCard from "@/Components/common/ComponentCard";
import PageMeta from "@/Components/common/PageMeta";
import AppLayout from "@/layout/AppLayout";
import BarChartOne from "@/Components/charts/bar/BarChartOne";
import PageBreadcrumb from "@/Components/common/PageBreadCrumb";

export default function Index({ title }) {
    return (
        <>

            <PageMeta
                title={title}
                description="This is React.js Ecommerce Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
            />
            <PageBreadcrumb pageTitle="Revenue" homeUrl="/admin/dashboard" />
            <div className="space-y-6">
                <ComponentCard title="Bar Chart 1">
                    <BarChartOne />
                </ComponentCard>
            </div>
        </>
    );
}

Index.layout = (page) => <AppLayout>{page}</AppLayout>;
