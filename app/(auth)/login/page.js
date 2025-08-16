"use client"
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../../../redux/slices/authSlice'
import { selectAuth } from '../../../redux/store'
import Link from 'next/link'

export default function LoginPage() {
  const dispatch = useDispatch()
  const { status, error } = useSelector(selectAuth)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    dispatch(login({ username, password }))
  }

  return (
    <div className="max-w-md mx-auto mt-24">
      <h1 className="text-3xl font-bold mb-6">Welcome back</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full py-2 bg-white text-black rounded" disabled={status==='loading'}>{status==='loading' ? 'Signing in...' : 'Sign in'}</button>
        {error && <p className="text-red-400 text-sm">{error}</p>}
      </form>
      <p className="mt-4 text-gray-400">New here? <Link className="underline" href="/register">Create an account</Link></p>
    </div>
  )
}
