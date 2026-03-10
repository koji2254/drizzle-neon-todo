import TodoList from "./todo-list"
import Header from "../components/Header"
import { getCurrentUser } from "@/lib/auth/auth"

export default async function DashboardPage() {

  const user = await getCurrentUser() 
  console.log(user)

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-2 text-gray-900">Your Todos</h1>
        <p className="text-sm mb-6 text-gray-600">{user?.email}</p>

        <TodoList />
      </main>
    </div>
  )
}