import React, {useEffect, useState} from 'react'

export default function FeedbackModal({onClose}){
  const [rating, setRating] = useState(0)
  const [comments, setComments] = useState('')
  const key = 'career_feedbacks'

  useEffect(()=>{
    // reset
    setRating(0); setComments('')
  }, [])

  function submit(e){
    e.preventDefault()
    const list = JSON.parse(localStorage.getItem(key) || '[]')
    list.push({rating, comments, date: new Date().toISOString()})
    localStorage.setItem(key, JSON.stringify(list))
    alert('Thanks for your feedback')
    onClose && onClose()
  }

  return (
    <div id="feedback-modal" className="feedback-modal" style={{display:'flex'}}>
      <div className="feedback-inner" role="dialog" aria-modal="true" aria-labelledby="feedback-title">
        <button className="feedback-close" onClick={onClose}>✕</button>
        <h3 id="feedback-title">We’d love your feedback!</h3>
        <p className="lead">Your opinion matters! Please take a moment to share your feedback.</p>
        <form id="feedback-form" onSubmit={submit}>
          <div className="rating" id="rating">
            {[1,2,3,4,5].map(n=> (
              <span key={n} className={`star ${rating>=n? 'selected':''}`} onClick={()=>setRating(n)} role="button" aria-label={`Rate ${n}`}>★</span>
            ))}
          </div>
          <div className="feedback-row">
            <textarea placeholder="Share your thoughts" value={comments} onChange={e=>setComments(e.target.value)} />
          </div>
          <div className="feedback-actions">
            <button className="btn outline" type="button" onClick={onClose}>Cancel</button>
            <button className="btn" type="submit">Send Feedback</button>
          </div>
        </form>
      </div>
    </div>
  )
}
