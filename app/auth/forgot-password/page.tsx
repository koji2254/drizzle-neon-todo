import { forgotPasswordAction } from "@/app/actions/auth/auth";

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 p-4">
      <div className="w-full max-w-md bg-white text-gray-700 p-8 rounded-xl shadow-md">

        <h1 className="text-2xl font-bold text-center mb-2">
          Forgot Password
        </h1>

        <p className="text-sm text-center text-gray-500 mb-6">
          Enter your email and we will send you a password reset link.
        </p>

        <form action={forgotPasswordAction} className="space-y-4">

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Send Reset Link
          </button>

        </form>

        <p className="text-sm text-center mt-6">
          Remember your password?{" "}
          <a
            href="/login"
            className="text-blue-600 hover:underline"
          >
            Back to Login
          </a>
        </p>

      </div>
    </div>
  );
}