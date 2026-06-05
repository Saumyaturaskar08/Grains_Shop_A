import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";

function Success() {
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

            <div className="w-24 h-24 rounded-3xl bg-green-700 flex items-center justify-center shadow-lg">
              <CheckCircle2 size={50} />
            </div>

          </div>

          <h1 className="text-6xl font-bold leading-tight mb-6">
            Password
            <br />
            Updated
          </h1>

          <p className="text-green-100 text-lg leading-8">
            Your password has been
            successfully updated.
            You can now securely login
            to your admin dashboard.
          </p>

          <div className="mt-10 flex gap-10">

            <div>

              <h2 className="text-3xl font-bold">
                Secure
              </h2>

              <p className="text-green-200 mt-1">
                Access
              </p>

            </div>

            <div>

              <h2 className="text-3xl font-bold">
                Success
              </h2>

              <p className="text-green-200 mt-1">
                Completed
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

            <div className="w-24 h-24 mx-auto rounded-3xl bg-green-800 text-white flex items-center justify-center shadow-lg">
              <CheckCircle2 size={50} />
            </div>

            <h1 className="text-4xl font-bold mt-5 text-stone-800">
              Password Updated
            </h1>

            <p className="text-stone-500 mt-2">
              Password reset successful
            </p>

          </div>

          {/* CARD */}
          <div className="bg-white rounded-[32px] border border-stone-200 shadow-sm p-8 text-center">

            {/* ICON */}
            <div className="w-28 h-28 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-8">

              <CheckCircle2
                size={60}
                className="text-green-700"
              />

            </div>

            {/* TITLE */}
            <h2 className="text-4xl font-bold text-stone-800">
              Success!
            </h2>

            {/* DESCRIPTION */}
            <p className="text-stone-500 mt-4 text-lg leading-8 max-w-md mx-auto">
              Your password has been
              reset successfully.
              Click below to login
              to your account.
            </p>

            {/* BUTTON */}
            <Link to="/">

              <button className="w-full h-14 rounded-2xl bg-green-800 hover:bg-green-900 text-white font-semibold text-lg transition mt-10">
                Back To Login
              </button>

            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Success;