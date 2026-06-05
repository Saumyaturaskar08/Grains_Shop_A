import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function ForgotPassword() {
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
              🔒
            </div>

          </div>

          <h1 className="text-6xl font-bold leading-tight mb-6">
            Forgot
            <br />
            Password?
          </h1>

          <p className="text-green-100 text-lg leading-8">
            Don&apos;t worry. Enter your
            registered email address and
            we&apos;ll send you an OTP to
            reset your password securely.
          </p>

          <div className="mt-10 flex gap-10">

            <div>
              <h2 className="text-3xl font-bold">
                Secure
              </h2>

              <p className="text-green-200 mt-1">
                Verification
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">
                Fast
              </h2>

              <p className="text-green-200 mt-1">
                Recovery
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
              🔒
            </div>

            <h1 className="text-4xl font-bold mt-5 text-stone-800">
              Forgot Password
            </h1>

            <p className="text-stone-500 mt-2">
              Reset your account password
            </p>

          </div>

          {/* CARD */}
          <div className="bg-white rounded-[32px] border border-stone-200 shadow-sm p-8 md:p-10">

            {/* HEADER */}
            <div className="mb-8">

              <Link
                to="/"
                className="inline-flex items-center gap-2 text-green-800 font-medium hover:underline mb-6"
              >
                <ArrowLeft size={18} />
                Back to Login
              </Link>

              <h2 className="text-4xl font-bold text-stone-800">
                Forgot Password
              </h2>

              <p className="text-stone-500 mt-3 text-lg leading-7">
                Enter your registered email
                and we&apos;ll send an OTP
                to reset your password.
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

              {/* BUTTON */}
              <button 
                className="w-full h-14 rounded-2xl bg-green-800 hover:bg-green-900 text-white font-semibold text-lg transition"
              >
                Send OTP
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

export default ForgotPassword;