"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAppDispatch } from "@/redux/hooks"
import { loginSuccess } from "@/redux/slices/authSlice"
import { register } from "@/services/auth"
import { RegisterPayload } from "@/types/auth"

export default function RegisterForm() {
  const router = useRouter()
  const dispatch = useAppDispatch()

  const [form, setForm] = useState<RegisterPayload>({
    accountType: "user",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "male",
    dob: "",
    password: "",
    confirmPassword: "",
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match")
      return
    }

    setLoading(true)
    try {
      const data = await register(form)

      if (form.accountType === "user") {
        dispatch(loginSuccess(data))
        router.push("/") // redirect to home
      } else {
        alert("Operator account created. Waiting for admin approval.")
        router.push("/auth/login")
      }
    } catch (err: any) {
      alert(err?.response?.data?.message || "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto p-8 mt-8 space-y-4 border rounded shadow-md bg-white"
    >
      <h1 className="text-2xl font-bold">Create Your Account</h1>
      <p className="text-gray-500">Start your journey with us</p>

      <div className="flex gap-4 mt-4">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="accountType"
            value="user"
            checked={form.accountType === "user"}
            onChange={(e) =>
              setForm({ ...form, accountType: e.target.value as "user" | "operator" })
            }
          />
          User
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="accountType"
            value="operator"
            checked={form.accountType === "operator"}
            onChange={(e) =>
              setForm({ ...form, accountType: e.target.value as "user" | "operator" })
            }
          />
          Operator
        </label>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
          className="border px-3 py-2 w-full"
          required
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={form.lastName}
          onChange={handleChange}
          className="border px-3 py-2 w-full"
          required
        />
      </div>

      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
        className="border px-3 py-2 w-full"
        required
      />

      <input
        type="tel"
        name="phone"
        placeholder="Phone Number"
        value={form.phone}
        onChange={handleChange}
        className="border px-3 py-2 w-full"
        required
      />

      <div className="flex gap-4">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="gender"
            value="male"
            checked={form.gender === "male"}
            onChange={handleChange}
          />
          Male
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="gender"
            value="female"
            checked={form.gender === "female"}
            onChange={handleChange}
          />
          Female
        </label>
      </div>

      <input
        type="date"
        name="dob"
        value={form.dob}
        onChange={handleChange}
        className="border px-3 py-2 w-full"
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        className="border px-3 py-2 w-full"
        required
      />

      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={form.confirmPassword}
        onChange={handleChange}
        className="border px-3 py-2 w-full"
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-black text-white py-2 mt-2 rounded hover:bg-gray-900 transition"
      >
        {loading ? "Creating Account..." : "Create Account"}
      </button>

      <p className="text-center text-sm mt-2">
        Already have an account?{" "}
        <a href="/auth/login" className="underline text-blue-600">
          Sign In
        </a>
      </p>
    </form>
  )
}
