"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAppDispatch } from "@/redux/hooks"
import { loginSuccess } from "@/redux/slices/authSlice"
import { login } from "@/services/auth"
import { LoginPayload } from "@/types/auth"

export default function LoginForm() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [form, setForm] = useState<LoginPayload>({ email: "", password: "" })
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const user = await login(form)
      dispatch(loginSuccess(user))

      if (user.role === "admin") router.push("/admin/dashboard")
      else if (user.role === "operator") {
        if (user.status === "pending") {
          alert("Operator account pending approval")
          router.push("/auth/login")
        } else router.push("/operator/dashboard")
      } else router.push("/")
    } catch (err: any) {
      alert(err?.response?.data?.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-8 mt-16 space-y-6 border rounded-lg shadow-lg bg-white"
    >
      <h1 className="text-3xl font-bold text-center">Welcome Back!</h1>
      <p className="text-center text-gray-500">Login to continue</p>

      <div className="flex flex-col gap-2">
        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="border px-3 py-2 rounded"
          placeholder="Enter your email"
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <label>Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          className="border px-3 py-2 rounded"
          placeholder="Enter your password"
          required
        />
        <a href="#" className="text-sm text-blue-600 hover:underline self-end mt-1">
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-black text-white py-2 rounded hover:bg-gray-900 transition"
      >
        {loading ? "Logging in..." : "Log In"}
      </button>

      <p className="text-center text-sm mt-2">
        Don’t have an account?{" "}
        <a href="/auth/register" className="text-blue-600 hover:underline">
          Register
        </a>
      </p>
    </form>
  )
}
