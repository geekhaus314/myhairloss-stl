import { useState, useEffect } from 'react'
import Head from 'next/head'
import Layout from '../components/Layout'

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [token, setToken] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [replying, setReplying] = useState(null)
  const [replyText, setReplyText] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState('')

  // Stay logged in across browser closes (localStorage) for up to 90 days
  useEffect(() => {
    const saved = localStorage.getItem('admin_token') || sessionStorage.getItem('admin_token')
    if (saved) {
      setToken(saved)
      setLoggedIn(true)
      localStorage.setItem('admin_token', saved)
      sessionStorage.removeItem('admin_token')
    }
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const json = await res.json()
      if (res.ok && json.token) {
        localStorage.setItem('admin_token', json.token)
        setToken(json.token)
        setLoggedIn(true)
        setPassword('')
      } else {
        setError(json.message || 'Wrong password. Try again, or text Jake and he will reset it for you.')
      }
    } catch {
      setError('Could not connect. Check your internet and try again.')
    }
    setLoading(false)
  }

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/admin/inquiries', {
        headers: { Authorization: `Bearer ${token}` },
      })
      const json = await res.json()
      if (res.ok) {
        setData(json)
        setError('')
      } else {
        setError('Your session expired. Please sign in again (it only happens about every 3 months).')
        handleLogout(true)
      }
    } catch {
      setError('Failed to load messages. Check your internet.')
    }
    setLoading(false)
  }

  useEffect(() => {
    if (loggedIn && token) fetchData()
  }, [loggedIn, token])

  const handleLogout = (skipConfirm) => {
    if (!skipConfirm && !window.confirm('Sign out? You will need the password to get back in.')) return
    localStorage.removeItem('admin_token')
    sessionStorage.removeItem('admin_token')
    setToken('')
    setLoggedIn(false)
    setData(null)
    setPassword('')
  }

  const openReply = (msg) => {
    setReplying(msg)
    setReplyText('')
    setSent('')
  }

  const sendReply = async () => {
    if (!replyText.trim()) return
    setSending(true)
    setSent('')
    try {
      const res = await fetch('/api/admin/reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ messageId: replying.id, to: replying.email, subject: replying.subject, replyText }),
      })
      const json = await res.json()
      if (res.ok) {
        setSent('Reply sent!')
        setReplyText('')
        setTimeout(() => { setReplying(null); setSent('') }, 1500)
      } else {
        setSent(json.message || 'Failed to send')
      }
    } catch {
      setSent('Network error — try again')
    }
    setSending(false)
  }

  const formatDate = (d) => {
    const dt = new Date(d)
    return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  if (!loggedIn) {
    return (
      <Layout dark={true}>
        <Head><title>Your Inbox | Brian Ivie Hair</title></Head>
        <main className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: '#0a0a0a' }}>
          <div className="w-full max-w-md p-8 sm:p-10 rounded-xl border" style={{ backgroundColor: 'rgba(253,253,251,0.03)', borderColor: 'rgba(197,160,89,0.2)' }}>
            <h1 className="text-3xl sm:text-4xl font-serif mb-2 text-center" style={{ color: '#fdfdfb' }}>Your Inbox</h1>
            <p className="text-center text-base mb-2" style={{ color: 'rgba(253,253,251,0.55)' }}>
              See booking requests and messages from the website.
            </p>
            <p className="text-center text-sm mb-8" style={{ color: 'rgba(253,253,251,0.4)' }}>
              After you sign in once, this page remembers you for about 3 months.
            </p>
            <form onSubmit={handleLogin}>
              <label className="block text-sm font-sans font-medium mb-2" style={{ color: 'rgba(253,253,251,0.7)' }}>
                Password
              </label>
              <div className="relative mb-3">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Type your password here"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-4 pr-24 rounded-lg font-sans border focus:outline-none"
                  style={{ backgroundColor: 'rgba(253,253,251,0.06)', borderColor: 'rgba(197,160,89,0.25)', color: '#fdfdfb', fontSize: '18px' }}
                  autoFocus
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-sans px-2 py-1 rounded"
                  style={{ color: '#c5a059' }}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {error && (
                <p className="text-sm font-sans mb-4 leading-relaxed p-3 rounded-lg" style={{ color: 'rgba(220,100,100,0.95)', backgroundColor: 'rgba(200,80,80,0.1)' }}>{error}</p>
              )}
              <button
                type="submit"
                disabled={loading || !password}
                className="w-full text-lg font-sans font-bold px-5 py-4 rounded-lg disabled:opacity-50"
                style={{ backgroundColor: '#c5a059', color: '#0a0a0a' }}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
            <div className="mt-8 p-4 rounded-lg text-center" style={{ backgroundColor: 'rgba(197,160,89,0.08)', border: '1px solid rgba(197,160,89,0.15)' }}>
              <p className="text-sm font-sans mb-2" style={{ color: 'rgba(253,253,251,0.6)' }}>Save this page so you can find it easily:</p>
              <p className="text-base font-sans font-bold mb-1" style={{ color: '#c5a059' }}>myhairloss.com/admin</p>
              <p className="text-xs font-sans leading-relaxed" style={{ color: 'rgba(253,253,251,0.4)' }}>
                On your phone: open this page → tap the Share button → "Add to Home Screen".
                On a computer: press Ctrl+D (or Cmd+D on Mac) to bookmark it.
              </p>
            </div>
            <p className="mt-6 text-center text-sm leading-relaxed" style={{ color: 'rgba(253,253,251,0.4)' }}>
              Forgot the password? Text or call Jake — he can reset it in under a minute.
            </p>
          </div>
        </main>
      </Layout>
    )
  }

  return (
    <Layout dark={true}>
      <Head><title>Inbox | Brian Ivie Hair</title></Head>
      <main className="min-h-screen" style={{ backgroundColor: '#0a0a0a' }}>
        <div className="max-w-6xl mx-auto px-6 pt-24 pb-20">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-serif" style={{ color: '#fdfdfb' }}>Inbox</h1>
              <p className="text-sm mt-1" style={{ color: 'rgba(253,253,251,0.4)' }}>Messages from the website · You stay signed in automatically</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={fetchData}
                className="text-sm font-sans px-5 py-3 rounded-lg border"
                style={{ borderColor: 'rgba(197,160,89,0.35)', color: 'rgba(253,253,251,0.7)' }}
              >
                Refresh
              </button>
              <button
                onClick={() => handleLogout(false)}
                className="text-sm font-sans px-5 py-3 rounded-lg border"
                style={{ borderColor: 'rgba(197,160,89,0.35)', color: 'rgba(253,253,251,0.7)' }}
              >
                Sign Out
              </button>
            </div>
          </div>

          {loading && !data && (
            <p className="text-center font-sans text-lg py-16" style={{ color: 'rgba(253,253,251,0.4)' }}>Loading your messages...</p>
          )}

          {error && (
            <p className="text-sm font-sans mb-6 p-4 rounded-lg" style={{ color: 'rgba(220,100,100,0.95)', backgroundColor: 'rgba(200,80,80,0.1)' }}>{error}</p>
          )}

          {data && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                <div className="rounded-xl p-6 border" style={{ backgroundColor: 'rgba(197,160,89,0.06)', borderColor: 'rgba(197,160,89,0.12)' }}>
                  <p className="text-4xl font-serif" style={{ color: '#c5a059' }}>{data.inquiries || 0}</p>
                  <p className="text-xs font-sans mt-2 uppercase tracking-wider" style={{ color: 'rgba(253,253,251,0.45)' }}>Inquiries</p>
                </div>
                <div className="rounded-xl p-6 border" style={{ backgroundColor: 'rgba(197,160,89,0.06)', borderColor: 'rgba(197,160,89,0.12)' }}>
                  <p className="text-4xl font-serif" style={{ color: '#c5a059' }}>{data.bookings || 0}</p>
                  <p className="text-xs font-sans mt-2 uppercase tracking-wider" style={{ color: 'rgba(253,253,251,0.45)' }}>Bookings</p>
                </div>
                <div className="rounded-xl p-6 border" style={{ backgroundColor: 'rgba(197,160,89,0.06)', borderColor: 'rgba(197,160,89,0.12)' }}>
                  <p className="text-4xl font-serif" style={{ color: '#c5a059' }}>{data.contacts || 0}</p>
                  <p className="text-xs font-sans mt-2 uppercase tracking-wider" style={{ color: 'rgba(253,253,251,0.45)' }}>Contact</p>
                </div>
              </div>

              {data.messages && data.messages.length > 0 ? (
                <div className="space-y-4">
                  {data.messages.map((msg, i) => (
                    <div key={i} className="rounded-xl p-6 border" style={{ backgroundColor: 'rgba(253,253,251,0.02)', borderColor: 'rgba(197,160,89,0.1)' }}>
                      <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-3">
                        <div className="min-w-0 flex-1">
                          <span className="text-base font-medium font-sans" style={{ color: '#fdfdfb' }}>{msg.name}</span>
                          <div className="text-sm font-sans mt-1" style={{ color: 'rgba(253,253,251,0.4)' }}>
                            {msg.email}
                            {msg.phone && <span className="ml-3">{msg.phone}</span>}
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          {msg.email && (
                            <button
                              onClick={() => openReply(msg)}
                              className="text-sm font-sans font-bold px-4 py-2 rounded-lg"
                              style={{ backgroundColor: '#c5a059', color: '#0a0a0a' }}
                            >
                              Reply
                            </button>
                          )}
                          <span className="text-xs font-sans whitespace-nowrap" style={{ color: 'rgba(253,253,251,0.3)' }}>
                            {formatDate(msg.createdAt)}
                          </span>
                        </div>
                      </div>
                      {msg.service && (
                        <p className="text-sm font-sans mb-2" style={{ color: '#c5a059' }}>{msg.service}</p>
                      )}
                      <p className="text-sm font-sans leading-relaxed whitespace-pre-wrap" style={{ color: 'rgba(253,253,251,0.55)' }}>{msg.message}</p>
                      <span className={`inline-block mt-3 text-[10px] uppercase tracking-wider font-sans px-2 py-1 rounded ${
                        msg.type === 'inquiry' ? 'text-amber-300 bg-amber-900/20' :
                        msg.type === 'booking' ? 'text-emerald-300 bg-emerald-900/20' :
                        'text-blue-300 bg-blue-900/20'
                      }`}>
                        {msg.type || 'contact'}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center font-sans text-lg py-16" style={{ color: 'rgba(253,253,251,0.3)' }}>No messages yet</p>
              )}
            </>
          )}
        </div>

        {replying && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.75)' }}>
            <div className="w-full max-w-lg rounded-xl border p-6" style={{ backgroundColor: '#111', borderColor: 'rgba(197,160,89,0.2)' }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-serif" style={{ color: '#fdfdfb' }}>Reply to {replying.name}</h2>
                <button onClick={() => setReplying(null)} className="text-sm font-sans px-3 py-1" style={{ color: 'rgba(253,253,251,0.5)' }}>Close</button>
              </div>
              <p className="text-sm font-sans mb-1" style={{ color: 'rgba(253,253,251,0.4)' }}>To: {replying.email}</p>
              {replying.service && <p className="text-sm font-sans mb-3" style={{ color: '#c5a059' }}>Re: {replying.service}</p>}
              <div className="rounded-lg p-3 mb-4 text-sm font-sans max-h-32 overflow-y-auto" style={{ backgroundColor: 'rgba(253,253,251,0.04)', color: 'rgba(253,253,251,0.45)' }}>
                {replying.message}
              </div>
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply here..."
                rows="6"
                className="w-full px-4 py-3 rounded-lg text-base font-sans border mb-3 focus:outline-none resize-none"
                style={{ backgroundColor: 'rgba(253,253,251,0.05)', borderColor: 'rgba(197,160,89,0.2)', color: '#fdfdfb' }}
                autoFocus
              />
              {sent && (
                <p className="text-sm font-sans mb-3" style={{ color: sent === 'Reply sent!' ? '#4ade80' : 'rgba(220,100,100,0.95)' }}>{sent}</p>
              )}
              <div className="flex gap-3 justify-end">
                <button onClick={() => setReplying(null)} className="text-sm font-sans px-4 py-2 rounded-lg border" style={{ borderColor: 'rgba(197,160,89,0.3)', color: 'rgba(253,253,251,0.6)' }}>Cancel</button>
                <button
                  onClick={sendReply}
                  disabled={sending || !replyText.trim()}
                  className="text-sm font-sans font-bold px-5 py-2 rounded-lg disabled:opacity-50"
                  style={{ backgroundColor: '#c5a059', color: '#0a0a0a' }}
                >{sending ? 'Sending...' : 'Send Reply'}</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </Layout>
  )
}
