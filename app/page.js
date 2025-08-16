import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold">Codexa</h1>
        <p className="text-gray-300">Your elite AI mentor for DSA.</p>
        <div className="space-x-4">
          <Link className="px-4 py-2 bg-white text-black rounded" href="/login">Login</Link>
          <Link className="px-4 py-2 bg-gray-800 border border-gray-700 rounded" href="/register">Get Started</Link>
        </div>
      </div>
    </main>
  )
}
