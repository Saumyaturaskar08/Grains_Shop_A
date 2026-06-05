import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

function Login() {
  const [showPassword, setShowPassword] =
    useState(false);

  return (
    <div className="min-h-screen flex bg-stone-100">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 bg-green-950 relative overflow-hidden items-center justify-center p-12">

        {/* Decorative Circles */}
        <div className="absolute w-72 h-72 bg-white/5 rounded-full -top-20 -left-20"></div>

        <div className="absolute w-96 h-96 bg-white/5 rounded-full bottom-0 right-0"></div>

        {/* Content */}
        <div className="relative z-10 max-w-md text-white">

          <div className="mb-8">

            <div className="w-20 h-20 rounded-3xl bg-green-700 flex items-center justify-center text-4xl shadow-lg">
              🌾
            </div>

          </div>

          <h1 className="text-6xl font-bold leading-tight mb-6">
            Turaskar
            <br />
            Grains
          </h1>

          <p className="text-green-100 text-lg leading-8">
            Premium Quality Grains,
            Pulses, Rice & Oils.
            Trusted family business
            serving customers since 1962.
          </p>

          <div className="mt-10 flex gap-10">

            <div>
              <h2 className="text-3xl font-bold">
                60+
              </h2>

              <p className="text-green-200 mt-1">
                Years Trust
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">
                5000+
              </h2>

              <p className="text-green-200 mt-1">
                Customers
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex items-center justify-center p-6">

        <div className="w-full max-w-md">

          {/* MOBILE LOGO */}
          <div className="lg:hidden text-center mb-8">

            <div className="w-20 h-20 mx-auto rounded-3xl bg-green-800 text-white flex items-center justify-center text-4xl shadow-lg">
              🌾
            </div>

            <h1 className="text-4xl font-bold mt-5 text-stone-800">
              Turaskar Grains
            </h1>

            <p className="text-stone-500 mt-2">
              Trusted Since 1962
            </p>

          </div>

          {/* CARD */}
          <div className="bg-white rounded-[32px] border border-stone-200 shadow-sm p-8 md:p-10">

            <div className="mb-8">

              <h2 className="text-4xl font-bold text-stone-800">
                Welcome Back
              </h2>

              <p className="text-stone-500 mt-3 text-lg">
                Login to your admin panel
              </p>

            </div>

            {/* FORM */}
            <form className="space-y-6">

              {/* EMAIL */}
              <div>

                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full h-14 rounded-2xl border border-stone-300 px-5 outline-none focus:border-green-700 focus:ring-4 focus:ring-green-100 transition"
                />

              </div>

              {/* PASSWORD */}
              <div>

                <div className="flex items-center justify-between mb-2">

                  <label className="text-sm font-semibold text-stone-700">
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-sm text-green-800 font-medium hover:underline"
                  >
                    Forgot Password?
                  </Link>

                </div>

                <div className="relative">

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Enter your password"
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

              {/* REMEMBER */}
              <div className="flex items-center justify-between">

                <label className="flex items-center gap-3 cursor-pointer">

                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-green-800"
                  />

                  <span className="text-stone-600">
                    Remember me
                  </span>

                </label>

              </div>

              {/* BUTTON */}
              <button
                className="w-full h-14 rounded-2xl bg-green-800 hover:bg-green-900 text-white font-semibold text-lg transition"
              >
                Login
              </button>

            </form>

            {/* FOOTER */}
            <div className="mt-8 text-center">

              <p className="text-stone-500">

                Don&apos;t have an account?{" "}

                <Link
                  to="/register"
                  className="text-green-800 font-semibold hover:underline"
                >
                  Register
                </Link>

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;