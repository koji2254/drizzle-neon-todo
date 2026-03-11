import { resetPasswordAction } from "@/app/actions/auth/auth";

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!token) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
        Invalid reset link
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 p-4">
      <div className="w-full max-w-md bg-white text-gray-700 p-8 rounded-xl shadow-md">

        <h1 className="text-2xl font-bold text-center mb-2">
          Reset Password
        </h1>

        <p className="text-sm text-center text-gray-500 mb-6">
          Enter a new password for your account.
        </p>

        <form action={resetPasswordAction} className="space-y-4">

          {/* Hidden token */}
          <input type="hidden" name="token" value={token} />

          <div>
            <label className="block text-sm font-medium mb-1">
              New Password
            </label>

            <input
              type="password"
              name="password"
              required
              minLength={6}
              placeholder="Enter new password"
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Update Password
          </button>

        </form>

      </div>
    </div>
  );
}