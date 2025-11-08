import React, { useState, useEffect } from 'react'
import Home from './components/Home'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Assessment from './components/Assessment'
import CareerExplorer from './components/CareerExplorer'
import CareerModal from './components/CareerModal'
import FeedbackModal from './components/FeedbackModal'
import Feedback from './components/Feedback'

// App-level simple router using state (keeps single-page behavior)
export default function App(){
  const [screen, setScreen] = useState('home') // home, login, dashboard, assessment, explorer
  const [careerModal, setCareerModal] = useState(null)
  const [feedbackOpen, setFeedbackOpen] = useState(false)

  useEffect(()=>{
    // expose simple navigators to mimic original inline HTML onclick handlers
    window.openLogin = () => setScreen('login')
    window.goHome = () => setScreen('home')
    window.goDash = () => setScreen('dashboard')
    window.openAllCareers = () => setScreen('explorer')
    window.openFeedbackModal = () => setFeedbackOpen(true)
    window.closeFeedbackModal = () => setFeedbackOpen(false)
    window.openCareerModal = (id) => setCareerModal(id)
    window.closeCareerModal = () => setCareerModal(null)
    // if the URL has a hash, open that screen (simple, shareable)
    const hash = (window.location.hash || '').replace('#','')
    if (hash) {
      // accept known screens only
      const valid = ['home','login','dashboard','assessment','explorer']
      if (valid.includes(hash)) setScreen(hash)
    }
  }, [])

  // keep the URL hash in sync with the current screen so links can open a specific page
  useEffect(()=>{
    try{
      if (screen) window.location.hash = `#${screen}`
    }catch(e){/* ignore during SSR or restricted envs */}
  }, [screen])

  return (
    <div>
      {screen === 'home' && <Home onStart={() => setScreen('login')} />}
      {screen === 'login' && <Login onSignedIn={() => setScreen('dashboard')} onCancel={() => setScreen('home')} />}
      {screen === 'dashboard' && <Dashboard onStartAssessment={() => setScreen('assessment')} onExplore={() => setScreen('explorer')} onLogout={() => setScreen('home')} />}
      {screen === 'assessment' && <Assessment onDone={() => setScreen('dashboard')} />}
      {screen === 'explorer' && <CareerExplorer onOpenCareer={(id)=>setCareerModal(id)} onBack={()=>setScreen('dashboard')} />}

  {careerModal && <CareerModal id={careerModal} onClose={()=>setCareerModal(null)} />}
  {feedbackOpen && <FeedbackModal onClose={()=>setFeedbackOpen(false)} />}

  {/* floating feedback button + popup (compact alternative) */}
  <Feedback />

    </div>
  )
}
