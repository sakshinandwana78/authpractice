import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit"
import { api } from "@/lib/api"

interface AuthState {
  isAuthenticated: boolean
  user: string | null
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  loading: false,
  error: null,
}

// LOGIN API
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (data: { email: string; password: string }, thunkAPI) => {
    try {
      const res = await api.post("/auth/login", data)
      return res.data.user.email
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Login failed"
      )
    }
  }
)

// REGISTER API
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (data: { email: string; password: string }, thunkAPI) => {
    try {
      const res = await api.post("/auth/register", data)
      return res.data.message
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Registration failed"
      )
    }
  }
)

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
    },
  },
  extraReducers: (builder) => {
    builder

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload
      })
      .addCase(loginUser.rejected, (state, action: any) => {
        state.loading = false
        state.error = action.payload
      })

      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false
      })
      .addCase(registerUser.rejected, (state, action: any) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer

// import { createSlice, PayloadAction } from "@reduxjs/toolkit"

// interface AuthState {
//   isAuthenticated: boolean
//   user: string | null
// }

// const initialState: AuthState = {
//   isAuthenticated: false,
//   user: null,
// }

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     login: (state, action: PayloadAction<string>) => {
//       state.isAuthenticated = true
//       state.user = action.payload
//     },
//     logout: (state) => {
//       state.isAuthenticated = false
//       state.user = null
//     },
//   },
// })

// export const { login, logout } = authSlice.actions
// export default authSlice.reducer