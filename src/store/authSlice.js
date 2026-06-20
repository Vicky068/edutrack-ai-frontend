import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api, { setAuthToken } from '../api/axios'

const tokenFromStorage = localStorage.getItem('token') || null
const userFromStorage = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null

export const registerUser = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => {
  try {
    const res = await api.post('/auth/register', payload)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message })
  }
})

export const loginUser = createAsyncThunk('auth/login', async (payload, { rejectWithValue }) => {
  try {
    const res = await api.post('/auth/login', payload)
    return res.data
  } catch (err) {
    return rejectWithValue(err.response?.data || { message: err.message })
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: tokenFromStorage,
    user: userFromStorage,
    loading: false,
    error: null
  },
  reducers: {
    logout(state) {
      state.token = null
      state.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      setAuthToken(null)
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => { state.loading = true; state.error = null })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
        localStorage.setItem('token', action.payload.token)
        localStorage.setItem('user', JSON.stringify(action.payload.user))
        setAuthToken(action.payload.token)
      })
      .addCase(registerUser.rejected, (state, action) => { state.loading = false; state.error = action.payload })

      .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.token = action.payload.token
        state.user = action.payload.user
        localStorage.setItem('token', action.payload.token)
        localStorage.setItem('user', JSON.stringify(action.payload.user))
        setAuthToken(action.payload.token)
      })
      .addCase(loginUser.rejected, (state, action) => { state.loading = false; state.error = action.payload })
  }
})

export const { logout } = authSlice.actions
export default authSlice.reducer
