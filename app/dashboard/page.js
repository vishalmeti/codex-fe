"use client"
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchMe } from '../../redux/slices/authSlice'
import { listSessions, setActiveSession } from '../../redux/slices/chatSlice'
import { selectAuth, selectChat } from '../../redux/store'
import Link from 'next/link'

export default function Dashboard() {
  const dispatch = useDispatch()
  const { user } = useSelector(selectAuth)
  const { sessions } = useSelector(selectChat)

  useEffect(() => {
    dispatch(fetchMe())
    dispatch(listSessions())
  }, [dispatch])

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p className="text-gray-400 mb-8">Welcome {user?.username}</p>
      <div className="flex gap-6">
        <div className="w-1/3 bg-gray-900 border border-gray-800 rounded p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold">Sessions</h2>
            <Link className="text-sm underline" href="/chat">New chat</Link>
          </div>
          <ul className="space-y-2">
            {sessions.map(s => (
              <li key={s.id}>
                <button className="text-left hover:underline" onClick={() => dispatch(setActiveSession(s))}>Session #{s.id}</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex-1 bg-gray-900 border border-gray-800 rounded p-4">
          <p className="text-gray-400">Select a session to view messages.</p>
        </div>
      </div>
    </div>
  )
}
