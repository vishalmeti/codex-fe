import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../lib/api'

export const createSession = createAsyncThunk('chat/createSession', async ({ problem } = {}) => {
  const { data } = await api.post('/api/mentor/sessions/', { problem })
  return data
})

export const sendMessage = createAsyncThunk('chat/sendMessage', async ({ sessionId, content }) => {
  const { data } = await api.post(`/api/mentor/sessions/${sessionId}/chat/`, { content })
  return { sessionId, message: data.message }
})

export const listSessions = createAsyncThunk('chat/listSessions', async () => {
  const { data } = await api.get('/api/mentor/sessions/')
  return data
})

const chatSlice = createSlice({
  name: 'chat',
  initialState: { sessions: [], activeSession: null, sending: false },
  reducers: {
    setActiveSession(state, action) {
      state.activeSession = action.payload
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createSession.fulfilled, (state, action) => {
        state.sessions.unshift(action.payload)
        state.activeSession = action.payload
      })
      .addCase(listSessions.fulfilled, (state, action) => { state.sessions = action.payload })
      .addCase(sendMessage.pending, (state) => { state.sending = true })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.sending = false
        const { sessionId, message } = action.payload
        const session = state.sessions.find(s => String(s.id) === String(sessionId))
        if (session) {
          session.messages.push({ role: 'assistant', content: message, id: Date.now(), created_at: new Date().toISOString() })
        }
      })
      .addCase(sendMessage.rejected, (state) => { state.sending = false })
  }
})

export const { setActiveSession } = chatSlice.actions
export default chatSlice.reducer
