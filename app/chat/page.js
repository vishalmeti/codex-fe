"use client"
import { useDispatch, useSelector } from 'react-redux'
import { createSession, sendMessage } from '../../redux/slices/chatSlice'
import { useEffect, useState } from 'react'
import { selectChat } from '../../redux/store'

export default function ChatPage() {
  const dispatch = useDispatch()
  const { activeSession, sending } = useSelector(selectChat)
  const [input, setInput] = useState('Describe the two sum problem and approach')

  useEffect(() => {
    if (!activeSession) {
      dispatch(createSession({}))
    }
  }, [dispatch, activeSession])

  const onSend = async (e) => {
    e.preventDefault()
    if (!activeSession) return
    await dispatch(sendMessage({ sessionId: activeSession.id, content: input }))
    setInput('')
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Codexa Mentor</h1>
      <div className="bg-gray-900 border border-gray-800 rounded p-4 min-h-[300px] mb-4">
        {!activeSession && <p className="text-gray-400">Starting session...</p>}
      </div>
      <form onSubmit={onSend} className="flex gap-2">
        <input className="flex-1 px-3 py-2 bg-gray-900 border border-gray-700 rounded" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Ask about a DSA problem..." />
        <button className="px-4 py-2 bg-white text-black rounded" disabled={sending || !activeSession}>{sending ? 'Thinking...' : 'Send'}</button>
      </form>
    </div>
  )
}
