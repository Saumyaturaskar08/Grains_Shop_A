import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
} from "react";

function VerifyOtp() {
  const [otp, setOtp] = useState([
    "",
    "",
    "",
    "",
  ]);

  const [timer, setTimer] =
    useState(30);

  const inputRefs = useRef([]);

  /* TIMER */
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () =>
      clearInterval(interval);
  }, [timer]);

  /* HANDLE OTP */
  const handleChange = (
    value,
    index
  ) => {
    // ONLY NUMBERS
    if (!/^\d*$/.test(value))
      return;

    const updatedOtp = [...otp];

    updatedOtp[index] =
      value.slice(-1);

    setOtp(updatedOtp);

    // MOVE NEXT
    if (
      value &&
      index < otp.length - 1
    ) {
      inputRefs.current[
        index + 1
      ]?.focus();
    }
  };

  /* BACKSPACE */
  const handleKeyDown = (
    e,
    index
  ) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[
        index - 1
      ]?.focus();
    }
  };

  /* RESEND */
  const handleResend = () => {
    setTimer(30);

    setOtp(["", "", "", ""]);

    inputRefs.current[0]?.focus();
  };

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
              🔐
            </div>

          </div>

          <h1 className="text-6xl font-bold leading-tight mb-6">
            Verify
            <br />
            OTP
          </h1>

          <p className="text-green-100 text-lg leading-8">
            We have sent a secure
            verification code to your
            registered email address.
            Enter the OTP below to
            continue.
          </p>

          <div className="mt-10 flex gap-10">

            <div>

              <h2 className="text-3xl font-bold">
                4 Digit
              </h2>

              <p className="text-green-200 mt-1">
                Secure OTP
              </p>

            </div>

            <div>

              <h2 className="text-3xl font-bold">
                30 Sec
              </h2>

              <p className="text-green-200 mt-1">
                Valid Timer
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
              🔐
            </div>

            <h1 className="text-4xl font-bold mt-5 text-stone-800">
              Verify OTP
            </h1>

            <p className="text-stone-500 mt-2">
              Enter verification code
            </p>

          </div>

          {/* CARD */}
          <div className="bg-white rounded-[32px] border border-stone-200 shadow-sm p-8">

            {/* HEADER */}
            <div className="mb-6">

              <Link
                to="/forgot-password"
                className="inline-flex items-center gap-2 text-green-800 font-medium hover:underline mb-6"
              >
                <ArrowLeft size={18} />
                Back
              </Link>

              <h2 className="text-4xl font-bold text-stone-800">
                OTP Verification
              </h2>

              <p className="text-stone-500 mt-3 text-lg leading-7">
                Enter the 4-digit OTP
                sent to your email.
              </p>

            </div>

            {/* OTP INPUTS */}
            <div className="flex justify-center gap-4 mb-6">

              {otp.map(
                (digit, index) => (
                  <input
                    key={index}
                    ref={(el) =>
                      (inputRefs.current[
                        index
                      ] = el)
                    }
                    type="text"
                    value={digit}
                    maxLength={1}
                    onChange={(e) =>
                      handleChange(
                        e.target.value,
                        index
                      )
                    }
                    onKeyDown={(e) =>
                      handleKeyDown(
                        e,
                        index
                      )
                    }
                    className="w-16 h-16 rounded-2xl border border-stone-300 text-center text-2xl font-bold outline-none focus:border-green-700 focus:ring-4 focus:ring-green-100 transition"
                  />
                )
              )}

            </div>

            {/* TIMER */}
            <div className="text-center mb-6">

              <p className="text-stone-500 text-sm">
                OTP expires in
              </p>

              <h3 className="text-3xl font-bold text-green-800 mt-1">
                00:
                {timer
                  .toString()
                  .padStart(2, "0")}
              </h3>

            </div>

            {/* VERIFY BUTTON */}
            <button className="w-full h-14 rounded-2xl bg-green-800 hover:bg-green-900 text-white font-semibold text-lg transition mt-2">
              Verify OTP
            </button>

            {/* RESEND */}
            <div className="mt-8 text-center">

              <p className="text-stone-500">
                Didn&apos;t receive OTP?
              </p>

              <button
                onClick={
                  handleResend
                }
                disabled={timer > 0}
                className={`mt-2 font-semibold ${
                  timer > 0
                    ? "text-stone-400 cursor-not-allowed"
                    : "text-green-800 hover:underline"
                }`}
              >
                Resend OTP
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default VerifyOtp;