import React, {useState, useEffect} from 'react'

// Ported tests from jd.html selection (personality MCQs + skills + interests)
const tests = {
  personality: {
    title: 'Personality Test',
    questions: [
      {
        id: 1,
        text: 'Which activity do you enjoy the most?',
        choices: [
          { key: 'a', label: 'Solving puzzles', category: 'Investigative' },
          { key: 'b', label: 'Designing or drawing', category: 'Artistic' },
          { key: 'c', label: 'Helping others', category: 'Social' },
          { key: 'd', label: 'Operating machines or tools', category: 'Realistic' }
        ]
      },
      {
        id: 2,
        text: 'What type of job environment do you prefer?',
        choices: [
          { key: 'a', label: 'Office with computers', category: 'Investigative' },
          { key: 'b', label: 'Creative studio', category: 'Artistic' },
          { key: 'c', label: 'Hospitals or social services', category: 'Social' },
          { key: 'd', label: 'Outdoor or workshops', category: 'Realistic' }
        ]
      },
      {
        id: 3,
        text: 'Which skill best describes you?',
        choices: [
          { key: 'a', label: 'Analytical and logical', category: 'Investigative' },
          { key: 'b', label: 'Artistic and expressive', category: 'Artistic' },
          { key: 'c', label: 'Empathetic and supportive', category: 'Social' },
          { key: 'd', label: 'Practical and hands-on', category: 'Realistic' }
        ]
      },
      {
        id: 4,
        text: 'What motivates you the most in a career?',
        choices: [
          { key: 'a', label: 'Innovation and technology', category: 'Investigative' },
          { key: 'b', label: 'Creating something new', category: 'Artistic' },
          { key: 'c', label: 'Making a positive impact', category: 'Social' },
          { key: 'd', label: 'Building or repairing things', category: 'Realistic' }
        ]
      },
      {
        id: 5,
        text: 'What subject do you enjoy the most?',
        choices: [
          { key: 'a', label: 'Math or Science', category: 'Investigative' },
          { key: 'b', label: 'Art or Literature', category: 'Artistic' },
          { key: 'c', label: 'Psychology or Biology', category: 'Social' },
          { key: 'd', label: 'Vocational/Technical subjects', category: 'Realistic' }
        ]
      }
    ],
    categories: ['Investigative','Artistic','Social','Realistic','Enterprising','Conventional']
  },
  skills: {
    title: 'Skills Evaluation',
    questions: [
      { id: 1, text: 'I can write clean, maintainable code.', skill: 'Programming' },
      { id: 2, text: 'I can explain complex ideas clearly to others.', skill: 'Communication' },
      { id: 3, text: 'I can analyze data and draw insights.', skill: 'Data Analysis' },
      { id: 4, text: 'I can design user-friendly interfaces.', skill: 'Design' }
    ]
  },
  interests: {
    title: 'Interests Survey',
    questions: [
      { id: 1, text: 'I enjoy learning about technology and how things work.', interest: 'Technology' },
      { id: 2, text: 'I enjoy working on team projects and helping people.', interest: 'Teamwork' },
      { id: 3, text: 'I enjoy analyzing numbers and trends.', interest: 'Analytics' }
    ]
  }
}

export default function Assessment({onDone}){
  const [currentTestKey, setCurrentTestKey] = useState('personality')
  const currentTest = tests[currentTestKey]
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState(new Array(currentTest.questions.length).fill(null))

  useEffect(()=>{
    // update if test changes
    setIndex(0)
    setAnswers(new Array(currentTest.questions.length).fill(null))
    const el = document.getElementById('test-title')
    if (el) el.innerText = currentTest.title
  }, [currentTestKey])

  function selectAnswer(val){
    const copy = [...answers]; copy[index] = val; setAnswers(copy)
  }

  function submit(){
    if (answers.some(a=>a===null)) return alert('Please answer all questions before submitting.')
    // evaluate personality: count categories
    if (currentTestKey === 'personality'){
      const scores = {}
      currentTest.questions.forEach((q,i)=>{
        const sel = answers[i]
        if (!sel) return
        const choice = q.choices.find(c=>c.key === sel)
        if (choice) scores[choice.category] = (scores[choice.category]||0) + 1
      })
      const ranked = Object.keys(scores).map(k=>({k,score:scores[k]})).sort((a,b)=>b.score-a.score)
      const res = {scores, ranked}
      const store = JSON.parse(localStorage.getItem('assessment_store')||'{}')
      store.personality = res
      localStorage.setItem('assessment_store', JSON.stringify(store))
    } else if (currentTestKey === 'skills'){
      const skillScores = {}
      currentTest.questions.forEach((q,i)=>{
        const val = answers[i]
        skillScores[q.skill] = (skillScores[q.skill]||0) + (val || 0)
      })
      const store = JSON.parse(localStorage.getItem('assessment_store')||'{}')
      store.skills = skillScores
      localStorage.setItem('assessment_store', JSON.stringify(store))
    } else if (currentTestKey === 'interests'){
      const intScores = {}
      currentTest.questions.forEach((q,i)=>{
        const val = answers[i]
        intScores[q.interest] = (intScores[q.interest]||0) + (val || 0)
      })
      const store = JSON.parse(localStorage.getItem('assessment_store')||'{}')
      store.interests = intScores
      localStorage.setItem('assessment_store', JSON.stringify(store))
    }

    alert('Results saved. Returning to dashboard.')
    onDone && onDone()
  }

  const q = currentTest.questions[index]

  return (
    <section id="assessment-screen" className="screen">
      <div className="assessment-wrap">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
          <div>
            <button className={`tab-btn ${currentTestKey==='personality'?'active':''}`} onClick={()=>setCurrentTestKey('personality')}>Personality</button>
            <button className={`tab-btn ${currentTestKey==='skills'?'active':''}`} onClick={()=>setCurrentTestKey('skills')}>Skills</button>
            <button className={`tab-btn ${currentTestKey==='interests'?'active':''}`} onClick={()=>setCurrentTestKey('interests')}>Interests</button>
          </div>
          <h2 id="test-title">{currentTest.title}</h2>
        </div>

        <div id="question-area" className="question-area">
          <div className="question-card">
            <div className="q-header">Question {index+1} of {currentTest.questions.length}</div>
            <div className="q-text">{q.text}</div>
            <div className="options">
              {q.choices ? q.choices.map(ch => (
                <button key={ch.key} className={`option ${answers[index]===ch.key? 'selected':''}`} onClick={()=>selectAnswer(ch.key)}>{ch.label}</button>
              )) : (
                // for skills/interests we render agree/neutral/disagree scale
                <>
                  <button className={`option ${answers[index]===2? 'selected':''}`} onClick={()=>selectAnswer(2)}>Agree</button>
                  <button className={`option ${answers[index]===1? 'selected':''}`} onClick={()=>selectAnswer(1)}>Neutral</button>
                  <button className={`option ${answers[index]===0? 'selected':''}`} onClick={()=>selectAnswer(0)}>Disagree</button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="assessment-actions">
          <button className="btn outline" id="prev-btn" onClick={()=>setIndex(i=>Math.max(0,i-1))} style={{display: index===0? 'none':'inline-block'}}>◀ Prev</button>
          <button className="btn" id="next-btn" onClick={()=>setIndex(i=>Math.min(currentTest.questions.length-1,i+1))} style={{display: index===currentTest.questions.length-1? 'none':'inline-block'}}>Next ▶</button>
          <button className="btn" id="submit-btn" onClick={submit} style={{display: index===currentTest.questions.length-1? 'inline-block':'none'}}>Submit</button>
        </div>
      </div>
    </section>
  )
}
