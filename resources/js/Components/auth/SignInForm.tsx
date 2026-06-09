import { useState } from "react";
import { Link, useForm } from "@inertiajs/react";
import { EyeCloseIcon, EyeIcon } from "../../icons";
import Label from "../form/Label";
import Input from "../form/input/InputField";
import Checkbox from "../form/input/Checkbox";
import Button from "../ui/button/Button";
import { route } from "ziggy-js";

export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [clientError, setClientError] = useState(null);

  const {
    data,
    setData,
    post,
    processing,
    errors,
    clearErrors,
  } = useForm({
    email: "admin@yopmail.com",
    password: "Admin@123",
    remember: false,
  });

  const validateEmail = (value) => {
    if (!value) return "Email is required";
    if (!/^\S+@\S+\.\S+$/.test(value)) return "Invalid email format";
    return null;
  };

  const submit = (e) => {
    e.preventDefault();
    post(route("admin.login.submit"));
  };

  return (
    <div className="flex flex-col flex-1">
      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div className="mb-6">
          <h1 className="mb-2 font-semibold text-gray-800 text-title-sm">
            Sign In
          </h1>
          <p className="text-sm text-gray-500">
            Enter your email and password to sign in!
          </p>
        </div>

        <form onSubmit={submit} className="space-y-6">
          {/* Email */}
          <div>
            <Label>Email *</Label>
            <Input
              type="email"
              value={data.email}
              placeholder="info@gmail.com"
              onChange={(e) => {
                const value = e.target.value;
                setData("email", value);
                setClientError(validateEmail(value));
                clearErrors("email"); // clear Laravel error
              }}
            />

            {/* Client-side error */}
            {clientError && (
              <p className="text-sm text-error-500 mt-1">
                {clientError}
              </p>
            )}

            {/* Server-side error */}
            {errors.email && (
              <p className="text-sm text-error-500 mt-1">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <Label>Password *</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={data.password}
                placeholder="Enter your password"
                onChange={(e) => {
                  setData("password", e.target.value);
                  clearErrors("password");
                }}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute cursor-pointer right-4 top-1/2 -translate-y-1/2"
              >
                {showPassword ? (
                  <EyeIcon className="size-5" />
                ) : (
                  <EyeCloseIcon className="size-5" />
                )}
              </span>
            </div>

            {errors.password && (
              <p className="text-sm text-error-500 mt-1">
                {errors.password}
              </p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Checkbox
                checked={data.remember}
                onChange={(e) =>
                  setData("remember", e.target.checked)
                }
              />
              <span className="text-sm text-gray-700">
                Keep me logged in
              </span>
            </div>

            <Link
              href="/admin/reset-password"
              className="text-sm text-brand-500"
            >
              Forgot password?
            </Link>
          </div>

          {/* Submit */}
          <Button className="w-full" size="sm" disabled={processing}>
            {processing ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </div>
    </div>
  );
}
