import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
} from "lucide-react";

import { useState } from "react";

function NewPassword() {
  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  return (
    <div className="min-h-screen flex bg-stone-100">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 bg-green-950 relative overflow-hidden items-center justify-center p-12">

        {/* Decorative Circles */}
        <div className="absolute w-72 h-72 bg-white/5 rounded-full -top-20 -left-20"></div>

        <div className="absolute w-96 h-96 bg-white/5 rounded-full bottom-0 right-0"></div>

        {/* CONTENT */}
        <div className="relative z-10 max-w-md text-white">

          <div className="mb-8">

            <div className="w-20 h-20 rounded-3xl bg-green-700 flex items-center justify-center text-4xl shadow-lg">
              🔑
            </div>

          </div>

          <h1 className="text-6xl font-bold leading-tight mb-6">
            Reset
            <br />
            Password
          </h1>

          <p className="text-green-100 text-lg leading-8">
            Create a strong new password
            for your admin account and
            continue managing your
            grain shop securely.
          </p>

          <div className="mt-10 flex gap-10">

            <div>

              <h2 className="text-3xl font-bold">
                Strong
              </h2>

              <p className="text-green-200 mt-1">
                Protection
              </p>

            </div>

            <div>

              <h2 className="text-3xl font-bold">
                Secure
              </h2>

              <p className="text-green-200 mt-1">
                Access
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex items-center justify-center p-6">

        <div className="w-full max-w-lg">

          {/* MOBILE HEADER */}
          <div className="lg:hidden text-center mb-8">

            <div className="w-20 h-20 mx-auto rounded-3xl bg-green-800 text-white flex items-center justify-center text-4xl shadow-lg">
              🔑
            </div>

            <h1 className="text-4xl font-bold mt-5 text-stone-800">
              Reset Password
            </h1>

            <p className="text-stone-500 mt-2">
              Create your new password
            </p>

          </div>

          {/* CARD */}
          <div className="bg-white rounded-[32px] border border-stone-200 shadow-sm p-8">

            {/* HEADER */}
            <div className="mb-6">

              <Link
                to="/verify-otp"
                className="inline-flex items-center gap-2 text-green-800 font-medium hover:underline mb-6"
              >
                <ArrowLeft size={18} />
                Back
              </Link>

              <h2 className="text-4xl font-bold text-stone-800">
                Create New Password
              </h2>

              <p className="text-stone-500 mt-3 text-lg leading-7">
                Your new password must
                be different from your
                previous password.
              </p>

            </div>

            {/* FORM */}
            <form className="space-y-6">

              {/* NEW PASSWORD */}
              <div>

                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  New Password
                </label>

                <div className="relative">

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Enter new password"
                    className="w-full h-14 rounded-2xl border border-stone-300 px-5 pr-14 outline-none focus:border-green-700 focus:ring-4 focus:ring-green-100 transition"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    className="absolute top-4 right-5 text-stone-500"
                  >
                    {showPassword ? (
                      <EyeOff size={22} />
                    ) : (
                      <Eye size={22} />
                    )}
                  </button>

                </div>

              </div>

              {/* CONFIRM PASSWORD */}
              <div>

                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  Confirm Password
                </label>

                <div className="relative">

                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Confirm password"
                    className="w-full h-14 rounded-2xl border border-stone-300 px-5 pr-14 outline-none focus:border-green-700 focus:ring-4 focus:ring-green-100 transition"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    className="absolute top-4 right-5 text-stone-500"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={22} />
                    ) : (
                      <Eye size={22} />
                    )}
                  </button>

                </div>

              </div>

              {/* PASSWORD RULES */}
              <div className="bg-stone-100 rounded-2xl p-4">

                <p className="text-sm font-semibold text-stone-700 mb-2">
                  Password must contain:
                </p>

                <ul className="space-y-1 text-sm text-stone-500">

                  <li>
                    • Minimum 8 characters
                  </li>

                  <li>
                    • One uppercase letter
                  </li>

                  <li>
                    • One number
                  </li>

                  <li>
                    • One special character
                  </li>

                </ul>

              </div>

              {/* BUTTON */}
              <button className="w-full h-14 rounded-2xl bg-green-800 hover:bg-green-900 text-white font-semibold text-lg transition">
                Reset Password
              </button>

            </form>

            {/* FOOTER */}
            <div className="mt-8 text-center">

              <p className="text-stone-500">

                Remember your password?{" "}

                <Link
                  to="/"
                  className="text-green-800 font-semibold hover:underline"
                >
                  Login
                </Link>

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default NewPassword;