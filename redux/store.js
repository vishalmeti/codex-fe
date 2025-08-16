import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import chatReducer from './slices/chatSlice'

export const makeStore = () => configureStore({
  reducer: {
    auth: authReducer,
    chat: chatReducer,
  },
})

export const store = makeStore()

export const selectAuth = (state) => state.auth
export const selectChat = (state) => state.chat
