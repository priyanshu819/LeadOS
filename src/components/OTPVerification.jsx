import { useEffect, useState } from "react";
import { HiMail, HiShieldCheck } from "react-icons/hi";

function OTPVerification({
  email,
  onVerify,
  onResend
}) {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(120);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (timer <= 0) return;

    const timeout = setTimeout(() => {
      setTimer(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timeout);
  }, [timer]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      await onVerify(otp);
    } catch (err) {
      setError(err.message || "Verification failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setLoading(true);

    try {
      await onResend();
      setOtp("");
      setTimer(120);
    } catch (err) {
      setError(err.message || "Unable to resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-center">

      <div className="w-14 h-14 mx-auto mb-5
                      rounded-2xl bg-indigo-100
                      text-indigo-600 flex
                      items-center justify-center">
        <HiMail size={28} />
      </div>

      <h2 className="text-2xl font-bold text-slate-900">
        Verify Your Email
      </h2>

      <p className="mt-3 text-sm text-slate-500">
        Enter the 6-digit verification code
        sent to your email.
      </p>

      <p className="mt-2 text-sm font-semibold
                    text-indigo-600 break-all">
        {email}
      </p>

      <form
        onSubmit={handleVerify}
        className="mt-7 space-y-5"
      >

        <input
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-label="Six digit verification code"
          maxLength={6}
          value={otp}
          required
          onChange={(e) => {
            setOtp(
              e.target.value.replace(/\D/g, "")
            );
            setError("");
          }}
          placeholder="000000"
          className="w-full py-4 rounded-xl
                     border border-slate-200
                     bg-white/70 text-center
                     text-2xl font-bold
                     tracking-[0.4em]
                     outline-none
                     focus:border-indigo-500
                     focus:ring-4
                     focus:ring-indigo-100"
        />

        {error && (
          <p role="alert"
             className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || otp.length !== 6}
          className="w-full py-3.5 rounded-xl
                     bg-linear-to-r from-indigo-600
                     to-blue-600 text-white
                     font-semibold flex items-center
                     justify-center gap-2
                     disabled:opacity-50
                     cursor-pointer"
        >
          <HiShieldCheck size={21} />

          {loading ? "Please wait..." : "Verify OTP"}
        </button>

      </form>

      <div className="mt-6 text-sm text-slate-500">

        {timer > 0 ? (
          <p>
            Resend OTP in {timer}s
          </p>
        ) : (
          <button
            type="button"
            disabled={loading}
            onClick={handleResend}
            className="text-indigo-600 font-semibold
                       cursor-pointer"
          >
            Resend OTP
          </button>
        )}

      </div>

    </div>
  );
}

export default OTPVerification;