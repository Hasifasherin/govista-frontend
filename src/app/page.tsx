"use client"

import { useAppSelector } from "@/redux/hooks"
import LoginForm from "@/components/auth/LoginForm"

export default function HomePage() {
  const { user } = useAppSelector((state) => state.auth)

  if (!user) {
    return <LoginForm />
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">
        Welcome, {user.name} 
      </h1>
      <p className="mt-2 text-gray-600">
        You are logged in as <b>{user.role}</b>
      </p>
    </div>
  )
}
