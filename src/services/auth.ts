import api from "./api"
import { LoginPayload, RegisterPayload } from "../types/auth"

export const login = async (data: LoginPayload) => {
  const res = await api.post("/auth/login", data)
  return res.data
}

export const register = async (data: RegisterPayload) => {
  const res = await api.post("/auth/register", data)
  return res.data
}
