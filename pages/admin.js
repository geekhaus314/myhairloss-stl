import { useState, useEffect, useCallback, useMemo } from 'react'
import Head from 'next/head'
import Layout from '../components/Layout'

const INBOX_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'booking', label: 'Bookings' },
  { id: 'consultation', label: 'Consultations' },
  { id: 'contact', label: 'Contact' },
  { id: 'inquiry', label: 'Inquiries' },
]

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
  const [inboxFilter, setInboxFilter] = useState('all')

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
    } catch (loginError) {
      console.error('Admin login failed', loginError)
      setError('Could not connect. Check your internet and try again.')
    }
    setLoading(false)
  }

  const handleLogout = useCallback((skipConfirm) => {
    if (!skipConfirm && !window.confirm('Sign out? You will need the password to get back in.')) return
    localStorage.removeItem('admin_token')
    sessionStorage.removeItem('admin_token')
    setToken('')
    setLoggedIn(false)
    setData(null)
    setPassword('')
  }, [])

  const fetchData = useCallback(async () => {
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
    } catch (loadError) {
      console.error('Admin inbox failed to load', loadError)
      setError('Failed to load messages. Check your internet.')
    }
    setLoading(false)
  }, [token, handleLogout])

  useEffect(() => {
    if (loggedIn && token) fetchData()
  }, [loggedIn, token, fetchData])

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
        window.setTimeout(() => { setReplying(null); setSent('') }, 1500)
      } else {
        setSent(json.message || 'Failed to send')
      }
    } catch (replyError) {
      console.error('Admin reply failed', replyError)
      setSent('Network error — try again')
    }
    setSending(false)
  }

  const formatDate = (d) => {
    const dt = new Date(d)
    return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  const filteredMessages = useMemo(() => {
    const messages = data?.messages || []
    if (inboxFilter === 'all') return messages
    return messages.filter((msg) => (msg.type || 'contact') === inboxFilter)
  }, [data, inboxFilter])

  if (!loggedIn) {
    return (
      <Layout>
        <Head><title>Your Inbox | Brian Ivie Hair</title></Head>
        <main className="section">
          <div className="wrap-narrow">
            <h1>Your Inbox</h1>
            <h2>Sign In</h2>
            <p className="lede">See booking requests and messages from the website.</p>
            <p>After you sign in once, this page remembers you for about 3 months.</p>
            <form onSubmit={handleLogin} style={{ display: 'grid', gap: '1rem', marginTop: '1.5rem' }}>
              <h3>Password</h3>
              <div className="field">
                <label htmlFor="admin-password">Password</label>
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  autoFocus
                />
              </div>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'} password
              </button>
              {error && <p className="alert alert-error" role="alert">{error}</p>}
              <button type="submit" disabled={loading || !password} className="btn btn-primary">
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
            <div className="alert" style={{ marginTop: '1.5rem' }}>
              <p>Save this page so you can find it easily:</p>
              <p><strong>myhairloss.com/admin</strong></p>
              <p>
                On your phone: open this page → tap the Share button → &quot;Add to Home Screen&quot;.
                On a computer: press Ctrl+D (or Cmd+D on Mac) to bookmark it.
              </p>
            </div>
            <p>Forgot the password? Text or call Jake — he can reset it in under a minute.</p>
          </div>
        </main>
      </Layout>
    )
  }

  return (
    <Layout>
      <Head><title>Inbox | Brian Ivie Hair</title></Head>
      <main className="section-tight">
        <div className="wrap">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <h1 style={{ marginBottom: '0.35rem' }}>Inbox</h1>
              <p style={{ margin: 0, color: 'var(--color-muted)' }}>Messages from the website · You stay signed in automatically</p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button type="button" className="btn btn-secondary" onClick={fetchData}>Refresh</button>
              <button type="button" className="btn btn-ghost" onClick={() => handleLogout(false)}>Sign Out</button>
            </div>
          </div>

          {loading && !data && (
            <p className="lede">Loading your messages...</p>
          )}

          {error && <p className="alert alert-error" role="alert">{error}</p>}

          {data && (
            <>
              <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(10rem, 1fr))', marginBottom: '2rem' }}>
                <div className="alert">
                  <p className="price data">{data.inquiries || 0}</p>
                  <p style={{ margin: 0 }}>Inquiries</p>
                </div>
                <div className="alert">
                  <p className="price data">{data.bookings || 0}</p>
                  <p style={{ margin: 0 }}>Bookings</p>
                </div>
                <div className="alert">
                  <p className="price data">{data.contacts || 0}</p>
                  <p style={{ margin: 0 }}>Contact</p>
                </div>
              </div>

              <div className="filter-row" role="group" aria-label="Inbox filters">
                {INBOX_FILTERS.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    className="filter-chip"
                    aria-pressed={inboxFilter === filter.id}
                    onClick={() => setInboxFilter(filter.id)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              {filteredMessages.length > 0 ? (
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {filteredMessages.map((msg) => (
                    <article key={msg.id || `${msg.email}-${msg.createdAt}`} className="alert">
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem' }}>
                        <div>
                          <strong>{msg.name}</strong>
                          <p style={{ margin: '0.25rem 0 0', color: 'var(--color-muted)' }}>
                            {msg.email}
                            {msg.phone && <span> · {msg.phone}</span>}
                          </p>
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                          {msg.email && (
                            <button type="button" className="btn btn-primary" onClick={() => openReply(msg)}>Reply</button>
                          )}
                          <span className="data" style={{ color: 'var(--color-muted)', fontSize: '0.875rem' }}>{formatDate(msg.createdAt)}</span>
                        </div>
                      </div>
                      {msg.service && <p style={{ color: 'var(--color-pine)', fontWeight: 600 }}>{msg.service}</p>}
                      <p style={{ whiteSpace: 'pre-wrap' }}>{msg.message}</p>
                      <p style={{ marginBottom: 0, fontSize: '0.875rem' }}>{msg.type || 'contact'}</p>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="lede">{inboxFilter === 'all' ? 'No messages yet' : 'No messages in this filter.'}</p>
              )}
            </>
          )}
        </div>

        {replying && (
          <div className="modal-backdrop">
            <div className="modal" role="dialog" aria-modal="true" aria-labelledby="reply-title">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
                <h2 id="reply-title" style={{ marginTop: 0 }}>Reply to {replying.name}</h2>
                <button type="button" className="btn btn-ghost" onClick={() => setReplying(null)}>Close</button>
              </div>
              <p>To: {replying.email}</p>
              {replying.service && <p>Re: {replying.service}</p>}
              <div className="alert" style={{ marginBottom: '1rem', maxHeight: '8rem', overflow: 'auto' }}>
                {replying.message}
              </div>
              <div className="field">
                <label htmlFor="admin-reply">Reply</label>
                <textarea
                  id="admin-reply"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  rows={6}
                  autoFocus
                />
              </div>
              {sent && (
                <p className={sent === 'Reply sent!' ? 'alert alert-success' : 'alert alert-error'} role="status">{sent}</p>
              )}
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setReplying(null)}>Cancel</button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={sendReply}
                  disabled={sending || !replyText.trim()}
                >
                  {sending ? 'Sending...' : 'Send Reply'}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </Layout>
  )
}
