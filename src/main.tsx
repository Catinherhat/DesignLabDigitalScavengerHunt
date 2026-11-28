import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowLeft, ArrowUpRight, ChevronDown, Compass, ScanLine, ShoppingBag, Sparkles, Telescope, WandSparkles } from 'lucide-react'
import './styles.css'

const missions = [
  { name: 'Learn more about our mission', detail: 'General Design Lab Info', tag: 'Digital clue', icon: ScanLine },
  { name: 'Explore Design Lab faculty', detail: 'Researchers in the Design Lab', tag: 'In-person', icon: Compass },
  { name: 'What is a Design-a-thon', detail: '6 hours to design something of your own!', tag: 'Finale', icon: Sparkles },
  { name: 'Find a Design Lab Research poster', detail: 'The work people have done', tag: 'Community', icon: WandSparkles },
]

function App() {
  const [selectedTask, setSelectedTask] = useState<number | null>(null)
  const [claimedTasks, setClaimedTasks] = useState<number[]>([])
  const missionRef = useRef<HTMLElement>(null)
  const thresholdRef = useRef<HTMLElement>(null)
  const introRef = useRef<HTMLElement>(null)
  const moved = useRef(false)

  const goToMission = () => thresholdRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const points = claimedTasks.length * 10
  const selectedMission = selectedTask === null ? null : missions[selectedTask]

  const claimPoints = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    if (selectedTask === null || claimedTasks.includes(selectedTask)) return
    setClaimedTasks([...claimedTasks, selectedTask])
  }

  useEffect(() => {
    const intro = introRef.current
    if (!intro) return
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY <= 0 || moved.current) return
      moved.current = true
      event.preventDefault()
      goToMission()
      window.setTimeout(() => { moved.current = false }, 900)
    }
    intro.addEventListener('wheel', onWheel, { passive: false })
    return () => intro.removeEventListener('wheel', onWheel)
  }, [])

  return (
    <main>
      <section className="intro" ref={introRef} aria-label="Welcome to the Design Lab scavenger hunt">
        <div className="intro-glow" />
        <nav><img className="brand-logo" src="/design-lab-logo.png" alt="The Design Lab" /><span className="nav-label">INTERACTIVE TRAIL / 2026</span><span className="nav-count">01 / 02</span></nav>
        <div className="intro-content">
          <p className="eyebrow">WELCOME, CURIOUS HUMAN</p>
          <h1>The <em>Design</em> Lab</h1>
          <p className="subtitle">a scavenger hunt</p>
          <div className="signal-line"><span /></div>
          <p className="lede">Explore The Design Lab's spaces, offerings, and mission through a hybrid scavenger hunt.</p>
        </div>
        <button className="scroll-prompt" onClick={goToMission} aria-label="Begin the scavenger hunt">
          <span>SCROLL TO CONTINUE</span><ChevronDown size={28} strokeWidth={1.5} /><ChevronDown size={28} strokeWidth={1.5} />
        </button>
      </section>

      <section className="threshold" ref={thresholdRef} aria-label="Physical threshold before the mission">
        <div className="threshold-rail" />
        <div className="threshold-mark"><span>PHYSICAL THRESHOLD</span><i /></div>
        <p>STEP THROUGH TO BEGIN</p>
        <div className="threshold-rail" />
      </section>

      <section className="mission" ref={missionRef} aria-label="Mission briefing">
        <div className="grid" />
        {selectedMission ? (
          <div className="task-page">
            <button className="task-back" onClick={() => setSelectedTask(null)}><ArrowLeft size={16} /> All adventures</button>
            <p className="eyebrow cyan">TASK UNLOCKED</p>
            <span className="task-icon"><selectedMission.icon size={28} /></span>
            <h2>{selectedMission.name}</h2>
            <p className="task-copy">{selectedMission.detail} Complete the prompt below to collect your reward and light up your point tracker.</p>
            <div className="task-challenge">
              <span>FIELD NOTE</span>
              <p>Follow the prompt, discover the clue, then return here to claim your points.</p>
              <a href="#claim" onClick={claimPoints} className={claimedTasks.includes(selectedTask!) ? 'claimed' : ''}>
                {claimedTasks.includes(selectedTask!) ? '10 points collected' : 'Complete task & collect +10 points'} <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        ) : <>
          <header className="mission-header">
            <div><p className="eyebrow cyan">MISSION BOARD</p><h2>Choose your <em>adventure.</em></h2></div>
            <div className="points"><span>POINTS EARNED</span><b>{String(points).padStart(3, '0')}</b><small>PTS</small><div className="point-lights"><i className={points >= 10 ? 'lit' : ''} /><i className={points >= 20 ? 'lit' : ''} /><i className={points >= 30 ? 'lit' : ''} /><i className={points >= 40 ? 'lit' : ''} /><i className={points >= 50 ? 'lit' : ''} /></div></div>
          </header>
          <div className="mission-board">
            {missions.map((mission, index) => {
            const Icon = mission.icon
            return <button className="mission-card" key={mission.name} onClick={() => setSelectedTask(index)}>
              <div className="card-top"><span className="target"><Icon size={19} /></span><span>{mission.tag}</span></div>
              <p className="status"><i /> AVAILABLE PATH</p>
              <h3>{mission.name}</h3>
              <p className="description">{mission.detail}</p>
              <div className="card-footer"><span>Explore freely</span><ArrowUpRight size={17} /></div>
            </button>
          })}
          </div>
          <button className="shop-button" aria-label="Open the points shop"><ShoppingBag size={19} /><span>POINTS SHOP</span><small>Spend your finds</small></button>
        </>}
        <button className="back" onClick={() => introRef.current?.scrollIntoView({ behavior: 'smooth' })}><ArrowDown size={17} /> Back to surface</button>
      </section>
    </main>
  )
}

export default App

createRoot(document.getElementById('root')!).render(<App />)
