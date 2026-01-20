import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { AuthUser } from "../../types/auth"

interface AuthState {
  user: AuthUser | null
  token: string | null
}

const initialState: AuthState = {
  user: null,
  token:
    typeof window !== "undefined"
      ? localStorage.getItem("accessToken")
      : null,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(
      state,
      action: PayloadAction<{ user: AuthUser; token: string }>
    ) {
      state.user = action.payload.user
      state.token = action.payload.token
      localStorage.setItem("accessToken", action.payload.token)
    },
    logout(state) {
      state.user = null
      state.token = null
      localStorage.removeItem("accessToken")
    },
  },
})

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer
