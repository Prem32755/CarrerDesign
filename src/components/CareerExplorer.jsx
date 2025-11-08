import React, {useEffect, useState} from 'react'

const careers = [
  {
    id: 'software_dev',
    title: 'Software Developer',
    category: 'Technology',
    description: 'Builds applications and software tools across web and mobile platforms.',
    requiredSkills: ['Programming','Problem-solving','Debugging'],
    tools: ['Git','VS Code'],
    education: 'B.Tech / BCA / Certifications',
    growth: 'High',
    salary: '$70k-$120k',
    courses: ['https://www.freecodecamp.org','https://www.codecademy.com'],
    icon: '💻'
  },

  {
    id: 'uiux_designer',
    title: 'UI/UX Designer',
    category: 'Design',
    description: 'Designs user-friendly interfaces and experiences with research-led workflows.',
    requiredSkills: ['Wireframing','Prototyping','Design thinking'],
    tools: ['Figma','Adobe XD'],
    education: 'Design degree / Portfolio',
    growth: 'High',
    salary: '$50k-$95k',
    courses: ['https://www.interaction-design.org','https://www.udemy.com/topic/ux-design/'],
    icon: '🎨'
  },

  {
    id: 'web_dev',
    title: 'Web Developer',
    category: 'Technology',
    description: 'Creates and maintains websites using front-end and back-end technologies.',
    requiredSkills: ['HTML','CSS','JavaScript','React'],
    tools: ['Chrome DevTools','Node.js'],
    education: 'Diploma/Degree + Projects',
    growth: 'High',
    salary: '$55k-$110k',
    courses: ['https://www.codecademy.com','https://www.freecodecamp.org'],
    icon: '🌐'
  },

  {
    id: 'mobile_dev',
    title: 'Mobile App Developer',
    category: 'Technology',
    description: 'Builds Android and iOS applications using native or cross-platform tools.',
    requiredSkills: ['Flutter','Kotlin','Swift'],
    tools: ['Android Studio','Xcode','Flutter'],
    education: 'BSc / Certifications / Portfolio',
    growth: 'High',
    salary: '$65k-$130k',
    courses: ['https://flutter.dev/docs','https://developer.android.com/courses'],
    icon: '📱'
  },

  {
    id: 'data_analyst',
    title: 'Data Analyst',
    category: 'Data',
    description: 'Analyzes data to produce insights for business decisions.',
    requiredSkills: ['Data Analysis','Programming','SQL'],
    tools: ['Python','Pandas','Tableau'],
    education: 'BSc Data Science / Statistics',
    growth: 'High',
    salary: '$60k-$110k',
    courses: ['https://www.coursera.org','https://www.edx.org'],
    icon: '📊'
  },

  {
    id: 'ux_designer',
    title: 'UX Researcher',
    category: 'Design',
    description: 'Conducts user research to inform product and design decisions.',
    requiredSkills: ['User Research','Usability Testing','Interviews'],
    tools: ['Lookback','UserTesting'],
    education: 'Psychology / HCI / Design',
    growth: 'Medium',
    salary: '$50k-$95k',
    courses: ['https://www.interaction-design.org'],
    icon: '🔍'
  },

  {
    id: 'project_manager',
    title: 'Project Manager',
    category: 'Management',
    description: 'Coordinates teams and ensures projects are delivered on time.',
    requiredSkills: ['Communication','Leadership','Planning'],
    tools: ['Jira','Trello'],
    education: 'Any degree + certs',
    growth: 'Medium',
    salary: '$65k-$120k',
    courses: ['https://www.pmi.org'],
    icon: '📈'
  },

  {
    id: 'devops_engineer',
    title: 'DevOps Engineer',
    category: 'Technology',
    description: 'Implements CI/CD pipelines and cloud infrastructure automation.',
    requiredSkills: ['CI/CD','Scripting','Cloud'],
    tools: ['Docker','Kubernetes','AWS'],
    education: 'BSc / Certifications',
    growth: 'High',
    salary: '$80k-$150k',
    courses: ['https://www.aws.training','https://www.udemy.com/topic/devops/'],
    icon: '⚙️'
  },

  {
    id: 'qa_engineer',
    title: 'QA Engineer',
    category: 'Quality',
    description: 'Ensures software quality through testing and automation.',
    requiredSkills: ['Testing','Automation','Attention to detail'],
    tools: ['Selenium','Cypress'],
    education: 'Degree / Certifications',
    growth: 'Medium',
    salary: '$45k-$90k',
    courses: ['https://www.udemy.com/topic/software-testing/'],
    icon: '🧪'
  },

  {
    id: 'data_scientist',
    title: 'Data Scientist',
    category: 'Data',
    description: 'Builds models to extract insights and predictions from data.',
    requiredSkills: ['Machine Learning','Statistics','Programming'],
    tools: ['Python','scikit-learn','TensorFlow'],
    education: 'MSc / BSc Data Science',
    growth: 'High',
    salary: '$90k-$160k',
    courses: ['https://www.coursera.org/specializations/machine-learning'],
    icon: '🤖'
  }
]

export default function CareerExplorer({onOpenCareer, onBack}){
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const [skill, setSkill] = useState('')

  useEffect(()=>{
    window.careers = careers
  }, [])

  const filtered = careers.filter(c=>{
    if (q && !(c.title.toLowerCase().includes(q.toLowerCase()) || c.description.toLowerCase().includes(q.toLowerCase()))) return false
    if (cat && c.category !== cat) return false
    if (skill && !(c.requiredSkills||[]).includes(skill)) return false
    return true
  })

  const categories = Array.from(new Set(careers.map(c=>c.category)))
  const skills = Array.from(new Set(careers.flatMap(c=>c.requiredSkills)))

  return (
    <section id="career-explorer-screen" className="screen">
      <div className="career-explorer">
        <header className="explorer-header">
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12}}>
            <h2>Career Explorer</h2>
            <div>
              <button className="btn outline" onClick={(e)=>{e.preventDefault(); onBack?.()}}>Back</button>
            </div>
          </div>
          <p>Discover a wide range of careers based on your interests and skills.</p>

          <div className="explorer-controls" aria-label="Career search and filters">
            <div className="search-box">
              <input id="career-search" type="search" placeholder="Search careers, skills, tools..." value={q} onChange={e=>setQ(e.target.value)} />
              <button id="career-search-btn" className="btn" onClick={(e)=>{e.preventDefault(); /* triggers filtering by state */}}>Search</button>
            </div>
            <div className="filters">
              <select id="category-filter" value={cat} onChange={e=>setCat(e.target.value)}>
                <option value="">All Categories</option>
                {categories.map(c=> <option key={c} value={c}>{c}</option>)}
              </select>

              <select id="skill-filter" value={skill} onChange={e=>setSkill(e.target.value)}>
                <option value="">All Skills</option>
                {skills.map(s=> <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </header>

        <div id="career-list" className="career-list">
          {filtered.map(c=> (
            <div key={c.id} className="career-card">
              <div className="career-card-top">
                <div className="career-icon">{c.icon}</div>
                <div className="career-head">
                  <h3>{c.title}</h3>
                  <div className="career-meta">{c.category} • {c.salary || ''}</div>
                </div>
              </div>
              <p className="career-desc">{c.description}</p>
              <p className="career-small"><strong>Skills required:</strong> {(c.requiredSkills||[]).join(', ')}</p>
              <p className="career-small"><strong>Education path:</strong> {c.education || 'N/A'}</p>
              <p className="career-small"><strong>Salary:</strong> {c.salary || 'N/A'}</p>
              <div className="career-actions">
                <button className="btn small" onClick={()=>{ window.openCareerModal?.(c.id); }}>Learn More</button>
                <a className="btn outline small" href={(c.courses && c.courses[0]) || '#'} target="_blank" rel="noreferrer">Courses</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
