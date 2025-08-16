"use client"
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { register } from '../../../redux/slices/authSlice'
import Link from 'next/link'

export default function RegisterPage() {
  const dispatch = useDispatch()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    dispatch(register({ username, email, password }))
  }

  return (
    <div className="max-w-md mx-auto mt-24">
      <h1 className="text-3xl font-bold mb-6">Create your account</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full px-3 py-2 bg-gray-900 border border-gray-700 rounded" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full py-2 bg-white text-black rounded">Create account</button>
      </form>
      <p className="mt-4 text-gray-400">Already have an account? <Link className="underline" href="/login">Sign in</Link></p>
    </div>
  )
}
