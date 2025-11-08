import React, {useEffect, useState} from 'react'

export default function Dashboard({onStartAssessment, onExplore, onLogout}){
  const [feedbackSummary, setFeedbackSummary] = useState(null)
  const [results, setResults] = useState(null)
  const [recommended, setRecommended] = useState([])

  useEffect(()=>{
    // feedback summary
    const list = JSON.parse(localStorage.getItem('career_feedbacks')||'[]')
    const avg = list.length ? (list.reduce((s,i)=>s+(i.rating||0),0)/list.length).toFixed(1) : null
    setFeedbackSummary({count:list.length, avg})

    // load assessment results if present
    const store = JSON.parse(localStorage.getItem('assessment_store') || '{}')
    if (Object.keys(store).length) {
      setResults(store)
      // compute recommendations based on skills (prefer skills)
      const recs = recommendCareersFromStore(store)
      setRecommended(recs)
    }
  }, [])

  function recommendCareersFromStore(store) {
    const careers = window.careers || []
    let skillsList = []
    if (store.skills) {
      skillsList = Object.keys(store.skills).sort((a,b)=>store.skills[b]-store.skills[a]).slice(0,3)
    }
    const matches = careers.map(c => {
      const common = (c.requiredSkills||[]).filter(s=>skillsList.includes(s)).length
      return {career:c, score: common}
    }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score).map(r=>r.career)
    return matches.length ? matches : careers.slice(0,2)
  }

  function retakeAll(){
    localStorage.removeItem('assessment_store')
    setResults(null)
    setRecommended([])
    alert('All results cleared. You can retake tests now.')
  }

  function downloadReport(){
    // load jsPDF if necessary and create a small report
    function makePdf(){
      try{
        const doc = new window.jspdf.jsPDF()
        let y = 20
        doc.setFontSize(16)
        doc.text('CareerPath — Assessment Report', 14, y)
        y += 10
        doc.setFontSize(12)
        if (results && results.personality) {
          doc.text('Personality:', 14, y); y+=7;
          (results.personality.ranked || []).slice(0,3).forEach(r=>{ doc.text(`${r.k} — ${r.score}`, 18, y); y+=7; });
        }
        if (results && results.skills) {
          y += 4; doc.text('Skills:', 14, y); y+=7;
          Object.keys(results.skills||{}).forEach(k=>{ doc.text(`${k} — ${results.skills[k]}`, 18, y); y+=7; });
        }
        if (results && results.interests) {
          y += 4; doc.text('Interests:', 14, y); y+=7;
          Object.keys(results.interests||{}).forEach(k=>{ doc.text(`${k} — ${results.interests[k]}`, 18, y); y+=7; });
        }
        doc.save('careerpath-report.pdf')
      }catch(err){
        console.error('PDF export failed', err)
        alert('PDF export failed. Is jsPDF available?')
      }
    }

    if (!window.jspdf){
      const s = document.createElement('script')
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
      s.onload = ()=> setTimeout(makePdf, 120)
      document.head.appendChild(s)
    } else {
      makePdf()
    }
  }

  return (
    <section id="dashboard-screen" className="screen">
      <header className="dash-header">
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <button className="btn outline small" onClick={(e)=>{e.preventDefault(); if (typeof onLogout === 'function') onLogout(); else if (typeof window.goHome === 'function') window.goHome(); }} aria-label="Back">← Back</button>
          <div className="dash-logo">CareerPath</div>
        </div>
        <nav className="dash-nav">
          <a href="#" id="goDashboard" onClick={(e)=>e.preventDefault()}>🏠 Dashboard</a>
          <a href="#" onClick={(e)=>{e.preventDefault(); window.showFeedbackList?.()}}>✉️ Feedback</a>
          <a href="#" id="logoutBtn" onClick={(e)=>{e.preventDefault(); onLogout?.()}}>⇢ Sign Out</a>
        </nav>
      </header>

      <div className="dash-container">
        <h1>Your Dashboard</h1>
        <p className="dash-subtitle">Start or continue your career assessments</p>

        {results && (
          <div id="results-summary" className="results-summary">
            <h2>Your Assessment Results</h2>
            {results.personality && (
              <div className="result-block"><h3>Personality</h3><p>Top types: {(results.personality.ranked||[]).slice(0,2).map(r=>`${r.k} (${r.score})`).join(', ')}</p></div>
            )}
            {results.skills && (
              <div className="result-block"><h3>Skills</h3><p>Top skills: {Object.keys(results.skills).sort((a,b)=>results.skills[b]-results.skills[a]).slice(0,3).join(', ')}</p></div>
            )}
            {results.interests && (
              <div className="result-block"><h3>Interests</h3><p>Top interests: {Object.keys(results.interests).sort((a,b)=>results.interests[b]-results.interests[a]).slice(0,3).join(', ')}</p></div>
            )}

            {recommended.length > 0 && (
              <div className="result-block"><h3>Recommended Careers</h3><ul>{recommended.map(c=> <li key={c.id}><strong>{c.title}</strong> — {c.education} — {c.salary}</li>)}</ul></div>
            )}

            <div className="result-actions">
              <button className="btn" onClick={retakeAll}>Retake Tests</button>
              <button className="btn outline" onClick={downloadReport}>Download Report (PDF)</button>
              <button className="btn outline" onClick={()=>onExplore?.()}>Explore Careers</button>
            </div>
          </div>
        )}

        <div className="assessment-cards">
          <div className="assessment-card">
            <div className="icon-box">🧠</div>
            <h3>Personality Assessment</h3>
            <p>Understand your personality type and best-fit careers.</p>
            <div className="info-row"><span>Time</span><span>10 mins</span></div>
            <div className="career-actions"><button className="btn" onClick={()=>onStartAssessment?.('personality')}>Start</button></div>
          </div>

          <div className="assessment-card">
            <div className="icon-box">🛠️</div>
            <h3>Skills Evaluation</h3>
            <p>Assess your technical and soft skills.</p>
            <div className="info-row"><span>Time</span><span>8 mins</span></div>
            <div className="career-actions"><button className="btn" onClick={()=>onStartAssessment?.('skills')}>Start</button></div>
          </div>

          <div className="assessment-card">
            <div className="icon-box">📚</div>
            <h3>Interest Inventory</h3>
            <p>Discover what fields excite you the most.</p>
            <div className="info-row"><span>Time</span><span>6 mins</span></div>
            <div className="career-actions"><button className="btn" onClick={()=>onStartAssessment?.('interests')}>Start</button></div>
          </div>

        </div>

        <div className="career-box">
          <h3>Explore Career Options</h3>
          <p>Find the perfect match for your abilities</p>
          <button className="btn small" onClick={(e)=>{e.preventDefault(); onExplore?.()}}>View All Careers</button>
        </div>

      </div>
    </section>
  )
}
