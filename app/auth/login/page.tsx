import { loginAction, startGoogleOAuthAction } from "@/app/actions/auth/auth"
import GoogleButton from "@/app/components/google-button"
import Link from "next/link"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900">
      <div className="w-full max-w-md text-gray-700 bg-white p-8 rounded-xl shadow-md">

        <h1 className="text-2xl font-bold text-center mb-6">
          Login
        </h1>

        <form action={loginAction} className="space-y-4">

          <div>
            <label className="block text-sm font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
          >
            Login
          </button>

        </form>

        <p className="text-sm text-center mt-4">
          Don't have an account?{" "}
          <Link href="/auth/register" className="text-green-600 hover:underline">
            Register
          </Link>
        </p>
        <p className="text-sm text-center mt-4">
          Forgot password?{" "}
          <Link href="/auth/forgot-password" className="text-green-600 hover:underline">
            Reset
          </Link>
        </p>

      <GoogleButton />
      </div>
    </div>
  )
}