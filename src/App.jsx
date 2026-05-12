import { useState, useEffect } from 'react'
import './App.css'

const ZONES = [
  { label: 'India',     flag: '🇮🇳', tz: 'Asia/Kolkata' },
  { label: 'UK',        flag: '🇬🇧', tz: 'Europe/London' },
  { label: 'Australia', flag: '🇦🇺', tz: 'Australia/Sydney' },
  { label: 'Dubai',     flag: '🇦🇪', tz: 'Asia/Dubai' },
  { label: 'USA',       flag: '🇺🇸', tz: 'America/New_York' },
  { label: 'Canada',    flag: '🇨🇦', tz: 'America/Toronto' },
]

function getTimeData(tz) {
  const now = new Date()

  const timeFmt = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })

  const dateFmt = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const parts = timeFmt.formatToParts(now)
  const hour   = parseInt(parts.find(p => p.type === 'hour').value, 10)
  const minute = parts.find(p => p.type === 'minute').value
  const second = parts.find(p => p.type === 'second').value

  // Display hour in 12-hour format
  const displayHour = hour % 12 === 0 ? 12 : hour % 12
  const ampm = hour < 12 ? 'AM' : 'PM'
  const hh = String(displayHour).padStart(2, '0')

  let condition, conditionClass
  if (hour >= 5 && hour < 12) {
    condition = 'Morning'
    conditionClass = 'morning'
  } else if (hour >= 12 && hour < 17) {
    condition = 'Afternoon'
    conditionClass = 'afternoon'
  } else if (hour >= 17 && hour < 20) {
    condition = 'Evening'
    conditionClass = 'evening'
  } else {
    condition = 'Night'
    conditionClass = 'night'
  }

  return {
    time: `${hh}:${minute}:${second}`,
    ampm,
    date: dateFmt.format(now),
    condition,
    conditionClass,
  }
}

function ClockCard({ zone }) {
  const [data, setData] = useState(() => getTimeData(zone.tz))

  useEffect(() => {
    const id = setInterval(() => setData(getTimeData(zone.tz)), 1000)
    return () => clearInterval(id)
  }, [zone.tz])

  return (
    <div className={`card ${data.conditionClass}`}>
      <div className="card-header">
        <span className="flag">{zone.flag}</span>
        <span className="country">{zone.label}</span>
        <span className={`badge ${data.conditionClass}`}>{data.condition}</span>
      </div>
      <div className="clock">
        <span className="digits">{data.time}</span>
        <span className="ampm">{data.ampm}</span>
      </div>
      <div className="date">{data.date}</div>
    </div>
  )
}

export default function App() {
  return (
    <div className="app">
      <header className="site-header">
        <h1>World Clock</h1>
        <p>Live time zones for your freelance clients</p>
      </header>
      <main className="grid">
        {ZONES.map(z => <ClockCard key={z.tz} zone={z} />)}
      </main>
    </div>
  )
}
