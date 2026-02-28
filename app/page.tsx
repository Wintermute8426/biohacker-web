'use client'

import { useState } from 'react'

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    // Mock login
    setUser({ email })
    setEmail('')
    setPassword('')
  }

  if (user) {
    return (
      <div style={{ background: '#000', color: '#fff', minHeight: '100vh', padding: '20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ color: '#00FFFF', marginBottom: '30px' }}>🧊 BIOHACKER</h1>
          
          <div style={{ marginBottom: '40px' }}>
            <h2 style={{ color: '#00FFFF', marginBottom: '20px' }}>Dashboard</h2>
            <p>Welcome, {user.email}!</p>
            <p style={{ marginTop: '20px', color: '#A0A0A0' }}>
              Full app with Cycles, Labs, and Settings available soon.
            </p>
          </div>

          <button
            onClick={() => setUser(null)}
            style={{
              padding: '10px 20px',
              background: '#FF0040',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            LOG OUT
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: '400px', padding: '40px 20px' }}>
        <h1 style={{ fontSize: '32px', color: '#00FFFF', marginBottom: '30px', textAlign: 'center' }}>🧊 BIOHACKER</h1>
        
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#A0A0A0', fontWeight: '600' }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="test@biohacker.com"
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(10, 14, 26, 0.8)',
                border: '1px solid #1A2540',
                borderRadius: '6px',
                color: '#fff',
                fontSize: '16px',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#A0A0A0', fontWeight: '600' }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: '100%',
                padding: '12px 16px',
                background: 'rgba(10, 14, 26, 0.8)',
                border: '1px solid #1A2540',
                borderRadius: '6px',
                color: '#fff',
                fontSize: '16px',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              height: '48px',
              background: '#00FFFF',
              color: '#000',
              border: 'none',
              borderRadius: '8px',
              fontWeight: 'bold',
              fontSize: '16px',
              cursor: 'pointer',
              marginTop: '8px',
              letterSpacing: '1px',
            }}
          >
            LOGIN
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '12px', color: '#A0A0A0' }}>
          Demo mode - any email/password works
        </p>
      </div>
    </div>
  )
}
