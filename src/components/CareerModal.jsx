import React from 'react'

const careers = window.careers || [
  {id:'software_dev', title:'Software Developer', category:'Technology', description:'Builds applications.', requiredSkills:['Programming'], salary:'$70k-$120k', icon:'💻'}
]

export default function CareerModal({id, onClose}){
  const c = (window.careers||careers).find(x=>x.id===id) || careers[0]
  return (
    <div id="career-modal" className="career-modal" style={{display:'flex'}}>
      <div className="career-modal-inner">
        <button className="modal-close" onClick={onClose}>✕</button>
        <h2>{c.icon} {c.title}</h2>
        <p><strong>Category:</strong> {c.category}</p>
        <p><strong>Salary:</strong> {c.salary}</p>
        <p><strong>Education:</strong> {c.education || 'N/A'}</p>
        <p style={{marginTop:8}}>{c.description}</p>
        <div style={{marginTop:14}}><button className="btn" onClick={()=>{ alert('Download not implemented in this demo.'); }}>Download Report</button> <button className="btn outline" onClick={onClose}>Close</button></div>
      </div>
    </div>
  )
}
