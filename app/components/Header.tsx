import { logoutAction } from "@/app/actions/auth/auth"

export default function Header() {
  return (
    <header className="bg-white shadow ">
      <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-800">Todo Dashboard</h2>

        <form action={logoutAction}>
          <button
            type="submit"
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
          >
            Logout
          </button>
        </form>
      </div>
    </header>
  )
}