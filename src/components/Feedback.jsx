import React, { useEffect, useRef, useState } from 'react'

export default function Feedback(){
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const popupRef = useRef(null)

  useEffect(()=>{
    function onDocClick(e){
      if (!popupRef.current) return
      if (!popupRef.current.contains(e.target) && e.target.id !== 'feedbackBtn') {
        setOpen(false)
      }
    }
    document.addEventListener('click', onDocClick)
    return ()=> document.removeEventListener('click', onDocClick)
  }, [])

  function openFloating(){
    setOpen(true)
    // focus will happen on next render
  }

  function closeFloating(){
    setOpen(false)
  }

  function submitFeedback(){
    const value = (text || '').trim()
    if (!value) return alert('Please enter your feedback before submitting.')
    try {
      const key = 'career_feedbacks'
      const existing = JSON.parse(localStorage.getItem(key) || '[]')
      existing.push({ name: null, email: null, rating: null, comments: value, ts: Date.now() })
      localStorage.setItem(key, JSON.stringify(existing))
      // update dashboard summary if present (keeps parity with original)
      if (typeof window.updateFeedbackSummary === 'function') window.updateFeedbackSummary()
      setText('')
      setOpen(false)
      setTimeout(()=> alert('Thank you for your feedback!'), 50)
    } catch(err){
      console.error('Feedback save failed', err)
      alert('Could not save feedback locally.')
    }
  }

  return (
    <>
      <button id="feedbackBtn" className="feedback-button" aria-label="Feedback" onClick={openFloating}>💬 Feedback</button>

      <div id="feedbackPopup" ref={popupRef} className="feedback-popup" role="dialog" aria-modal="false" aria-hidden={!open} style={{display: open? 'block':'none'}}>
        <div className="feedback-content">
          <h3>We value your feedback!</h3>
          <textarea id="feedbackText" placeholder="Share your thoughts..." rows={4} value={text} onChange={e=>setText(e.target.value)} />
          <div style={{marginTop:8}}>
            <button id="feedbackSubmit" className="btn" onClick={submitFeedback}>Submit</button>
            <button id="feedbackClose" className="btn outline" onClick={closeFloating}>Close</button>
          </div>
        </div>
      </div>
    </>
  )
}
