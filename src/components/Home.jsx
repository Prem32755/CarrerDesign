import React from 'react'

export default function Home({onStart}){
  return (
    <div id="home-screen" className="screen active">
      <header className="navbar">
        <div className="logo">CareerPath</div>
        <nav>
          <a href="#" onClick={(e)=>{e.preventDefault(); window.openLogin?.()}}>Sign In</a>
          <button className="btn outline small" onClick={(e)=>{e.preventDefault(); window.openFeedbackModal?.()}}>Give Feedback</button>
          <button className="btn small" onClick={(e)=>{e.preventDefault(); window.openLogin?.()}}>Get Started</button>
        </nav>
      </header>

      <section className="hero">
        <h1>Find Your Perfect <span>Career Path</span></h1>
        <p>Take scientifically-backed assessments to discover your strengths and career options.</p>

        <div className="hero-btns">
          <button className="btn" onClick={(e)=>{e.preventDefault(); window.openLogin?.()}}>Get Started Free</button>
          <button className="btn outline">Explore Careers</button>
        </div>
      </section>

      <section className="assessment-section">
        <h2>Comprehensive Career Assessment</h2>
        <p className="subtext">We give you a complete picture of your future potential.</p>
        <div className="grid">
          <div className="card"><h3>Personality Assessment</h3></div>
          <div className="card"><h3>Skills Evaluation</h3></div>
          <div className="card"><h3>Interest Inventory</h3></div>
          <div className="card"><h3>Career Insights</h3></div>
        </div>
      </section>

      <section className="cta">
        <h3>Ready to Discover Your Future?</h3>
        <p>Join thousands who found the right career path.</p>
        <button className="btn" onClick={(e)=>{e.preventDefault(); window.openLogin?.()}}>Start Your Assessment</button>
      </section>
    </div>
  )
}
