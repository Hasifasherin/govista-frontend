export type AccountType = "user" | "operator"

export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  accountType: AccountType
  firstName: string
  lastName: string
  email: string
  phone: string
  gender: "male" | "female"
  dob: string 
  password: string
  confirmPassword: string
}

export interface AuthUser {
  id: string
  name: string 
  email: string
  role: "user" | "operator" | "admin"
  status?: "pending" | "approved" 
}
