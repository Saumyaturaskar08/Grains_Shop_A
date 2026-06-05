import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

function Register() {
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
              🌾
            </div>

          </div>

          <h1 className="text-6xl font-bold leading-tight mb-6">
            Create
            <br />
            Account
          </h1>

          <p className="text-green-100 text-lg leading-8">
            Join Turaskar Grains
            admin panel and manage
            products, inventory,
            customers, and orders
            efficiently.
          </p>

          <div className="mt-10 flex gap-10">

            <div>
              <h2 className="text-3xl font-bold">
                Smart
              </h2>

              <p className="text-green-200 mt-1">
                Management
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">
                Secure
              </h2>

              <p className="text-green-200 mt-1">
                Dashboard
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex items-center justify-center p-6">

        <div className="w-full max-w-md">

          {/* MOBILE HEADER */}
          <div className="lg:hidden text-center mb-8">

            <div className="w-20 h-20 mx-auto rounded-3xl bg-green-800 text-white flex items-center justify-center text-4xl shadow-lg">
              🌾
            </div>

            <h1 className="text-4xl font-bold mt-5 text-stone-800">
              Create Account
            </h1>

            <p className="text-stone-500 mt-2">
              Register your admin account
            </p>

          </div>

          {/* CARD */}
          <div className="bg-white rounded-[32px] border border-stone-200 shadow-sm p-8 md:p-10">

            {/* HEADER */}
            <div className="mb-8">

              <h2 className="text-4xl font-bold text-stone-800">
                Register
              </h2>

              <p className="text-stone-500 mt-3 text-lg">
                Create your admin account
              </p>

            </div>

            {/* FORM */}
            <form className="space-y-6">

              {/* FULL NAME */}
              <div>

                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter full name"
                  className="w-full h-14 rounded-2xl border border-stone-300 px-5 outline-none focus:border-green-700 focus:ring-4 focus:ring-green-100 transition"
                />

              </div>

              {/* EMAIL */}
              <div>

                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter email"
                  className="w-full h-14 rounded-2xl border border-stone-300 px-5 outline-none focus:border-green-700 focus:ring-4 focus:ring-green-100 transition"
                />

              </div>

              {/* PASSWORD */}
              <div>

                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  Password
                </label>

                <div className="relative">

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    placeholder="Enter password"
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

              {/* BUTTON */}
              <button
                className="w-full h-14 rounded-2xl bg-green-800 hover:bg-green-900 text-white font-semibold text-lg transition"
              >
                Create Account
              </button>

            </form>

            {/* FOOTER */}
            <div className="mt-8 text-center">

              <p className="text-stone-500">

                Already have an account?{" "}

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

export default Register;