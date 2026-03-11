import Link from "next/link";

export default async function Home() {
  return (
    <main className="min-h-screen bg-gray-900 flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Welcome to My Todo App
        </h1>

        <p className="text-gray-300 text-lg mb-8">
          A modern Todo application built with{" "}
          <span className="text-blue-400 font-semibold">Next.js</span>,{" "}
          <span className="text-green-400 font-semibold">Drizzle ORM</span>,{" "}
          <span className="text-purple-400 font-semibold">Neon Database</span>,{" "}
          and{" "}
          <span className="text-yellow-400 font-semibold">
            Next-Level Authentication
          </span>.
        </p>

        <div className="flex justify-center gap-4">

          <Link
            href="/auth/login"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Login
          </Link>

          <Link
            href="/auth/register"
            className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Register
          </Link>

        </div>

      </div>
    </main>
  );
}