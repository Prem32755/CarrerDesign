import React, {useState} from 'react'

export default function Login({onSignedIn, onCancel}){
  const [tab, setTab] = useState('signin')
  const [loading, setLoading] = useState(false)
  const handleSubmit = (e) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)
    // simulate a short auth delay then navigate to dashboard via onSignedIn
    setTimeout(() => {
      setLoading(false)
      // set a shareable hash so the dashboard can be opened directly via URL
      try{ window.location.hash = '#dashboard' }catch(e){}
      onSignedIn && onSignedIn()
    }, 400)
  }
  return (
    // center the login container vertically and horizontally
    <div id="login-screen" className="screen" style={{minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20}}>
      <div className="login-container" style={{width: '100%', maxWidth: 420}}>
        <div className="form-box" style={{boxShadow: '0 6px 20px rgba(0,0,0,0.08)', padding: 24, borderRadius: 10, background: 'white'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <div className="icon-circle">🎯</div>
            <button onClick={(e)=>{e.preventDefault(); onCancel && onCancel()}} style={{background:'transparent', border:'none', fontSize:16, cursor:'pointer'}}>✕</button>
          </div>
          <h2 style={{marginTop:6}}>Welcome to CareerPath</h2>
          <p className="subtitle">Start your perfect career journey</p>

          <div className="tab-buttons" style={{marginTop:12, display:'flex', gap:8}}>
            <button className={`tab-btn ${tab==='signin'?'active':''}`} onClick={()=>setTab('signin')}>Sign In</button>
            <button className={`tab-btn ${tab==='signup'?'active':''}`} onClick={()=>setTab('signup')}>Sign Up</button>
          </div>

          {tab==='signin' && (
            <form id="signin" className="form active" onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', gap:8, marginTop:12}} aria-busy={loading}>
              <label>Email</label>
              <input type="email" required disabled={loading} />
              <label>Password</label>
              <input type="password" required disabled={loading} />
              <button className="submit-btn" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
            </form>
          )}

          {tab==='signup' && (
            <form id="signup" className="form active" onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', gap:8, marginTop:12}} aria-busy={loading}>
              <label>Name</label>
              <input type="text" required disabled={loading} />
              <label>Email</label>
              <input type="email" required disabled={loading} />
              <label>Password</label>
              <input type="password" required disabled={loading} />
              <button className="submit-btn" type="submit" disabled={loading}>{loading ? 'Creating...' : 'Create Account'}</button>
            </form>
          )}

          <p style={{marginTop:10}}>
            By signing in you agree to our terms and privacy policy.
          </p>

        </div>
      </div>
    </div>
  )
}
