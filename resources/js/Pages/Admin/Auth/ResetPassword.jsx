import PageMeta from "@/Components/common/PageMeta";
import AuthLayout from "./AuthPageLayout";
import SignInForm from "@/Components/auth/SignInForm";

export default function ResetPassword({title}) {
  return (
    <>
      <PageMeta
        title={title}
        description="This is React.js SignIn Tables Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <AuthLayout>
        <SignInForm />
      </AuthLayout>
    </>
  );
}
