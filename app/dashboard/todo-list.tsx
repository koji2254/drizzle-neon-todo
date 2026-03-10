"use client"

import { useState } from "react"

const dummyTodos = [
  { id: 1, text: "Finish Next.js auth system", done: false },
  { id: 2, text: "Connect todos to user account", done: false },
  { id: 3, text: "Deploy project", done: true },
]

export default function TodoList() {
  const [todos, setTodos] = useState(dummyTodos)

  function toggleTodo(id: number) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  return (
    <div className="bg-white rounded-xl shadow p-4 space-y-3">
      {todos.map((todo) => (
        <div
          key={todo.id}
          className="flex items-center gap-3 border-b pb-2"
        >
          <input
            type="checkbox"
            checked={todo.done}
            onChange={() => toggleTodo(todo.id)}
            className="w-5 h-5"
          />

          <span
            className={`text-gray-700 ${
              todo.done ? "line-through text-gray-400" : ""
            }`}
          >
            {todo.text}
          </span>
        </div>
      ))}
    </div>
  )
}