import { useState, useEffect } from 'react'
import { ROLES, JOB_START } from '../data'

function formatUptime(ms) {
  const totalSec = Math.floor(ms / 1000)
  const days = Math.floor(totalSec / 86400)
  const hrs = Math.floor((totalSec % 86400) / 3600)
  const mins = Math.floor((totalSec % 3600) / 60)
  const secs = totalSec % 60
  return { days, hrs: String(hrs).padStart(2, '0'), mins: String(mins).padStart(2, '0'), secs: String(secs).padStart(2, '0') }
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [uptime, setUptime] = useState(formatUptime(Date.now() - JOB_START))

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx(i => (i + 1) % ROLES.length)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const id = setInterval(() => {
      setUptime(formatUptime(Date.now() - JOB_START))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="hero">
      <div className="container">

        <div className="hero-status">
          <span className="dot" />
          AVAILABLE FOR NEW OPPORTUNITIES
        </div>

        <h1 className="hero-name">
          DANCAN<br />
          <span className="highlight">MBUVI</span>
        </h1>

        <div className="hero-role-wrapper">
          <span className="hero-role" key={roleIdx}>
            {'> '}{ROLES[roleIdx]}<span className="cursor" />
          </span>
        </div>

        <p className="hero-bio">
          IT Support Technician &amp; Fullstack Developer based in Nairobi, Kenya.
          I keep enterprise infrastructure running — across networks, servers, and cloud —
          and build the software that runs on top of it.
        </p>

        <div className="hero-uptime">
          <div>
            <span className="label">$ uptime --at</span>
            Dairyland East Africa
          </div>
          <div>
            <span className="label">active since</span>
            16 Sep 2025
          </div>
          <div>
            <span className="label">runtime &nbsp;&nbsp;</span>
            {uptime.days}d {uptime.hrs}h {uptime.mins}m {uptime.secs}s
          </div>
        </div>

        <div className="hero-ctas">
          <a href="#experience" className="btn btn-primary">View Experience</a>
          <a href="#contact" className="btn btn-secondary">Get in Touch</a>
        </div>
      </div>

      <div className="hero-scroll-hint">SCROLL</div>
    </section>
  )
}
