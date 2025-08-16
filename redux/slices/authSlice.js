import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../lib/api'

export const login = createAsyncThunk('auth/login', async ({ username, password }) => {
  await api.post('/api/auth/login/', { username, password })
  const { data } = await api.get('/api/auth/me/')
  return data
})

export const register = createAsyncThunk('auth/register', async ({ username, email, password }) => {
  await api.post('/api/auth/register/', { username, email, password })
  const { data } = await api.post('/api/auth/login/', { username, password })
  return data
})

export const fetchMe = createAsyncThunk('auth/me', async () => {
  const { data } = await api.get('/api/auth/me/')
  return data
})

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, status: 'idle', error: null },
  reducers: {
    logout(state) {
      state.user = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => { state.status = 'loading' })
      .addCase(login.fulfilled, (state, action) => { state.status = 'succeeded'; state.user = action.payload })
      .addCase(login.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message })
      .addCase(register.fulfilled, (state, action) => { state.user = action.payload })
      .addCase(fetchMe.fulfilled, (state, action) => { state.user = action.payload })
  }
})

export const { logout } = authSlice.actions
export default authSlice.reducer
