import { useEffect, useRef, useState } from 'react'
import { performances, musicalJourney } from './data/musician'
import './Jazz.css'

const recordings: Record<string, { platform: string, url: string, player: string }> = {
  'Autumn Leaves': { platform: 'TikTok', url: 'https://www.tiktok.com/@bhuwantamang08/video/7690055402481782024?lang=en', player: 'https://www.tiktok.com/player/v1/7690055402481782024?autoplay=1&muted=0&controls=1' },
  'Take Five': { platform: 'TikTok', url: 'https://www.tiktok.com/@bhuwantamang08/video/7697409501430828296?lang=en', player: 'https://www.tiktok.com/player/v1/7697409501430828296?autoplay=1&muted=0&controls=1' },
  'Oleo': { platform: 'Instagram', url: 'https://www.instagram.com/p/DB5YDOliqfc/', player: 'https://www.instagram.com/p/DB5YDOliqfc/embed/' },
}

const colours = ['#d4a574','#f5ebe0','#c9a227','#a89078']
const numbers = ['A1','A2','B1','B2']

function Sleeve({ index }: { index: number }) {
  const track = performances[index]
  return <svg viewBox="0 0 400 400" aria-hidden="true" className="sleeve">
    <rect width="400" height="400" fill={colours[index]}/>
    <g fill="#14100c">
      <text x="19" y="29" fontSize="12" letterSpacing="3">BHUWAN TAMANG</text>
      <text x="375" y="29" textAnchor="end" fontSize="12">BT / {numbers[index]}</text>
      <path d="M18 42H382" stroke="currentColor" style={{color:'#14100c'}}/>
      <text x="15" y="98" fontSize={index===0?54:63} letterSpacing="-3" fontFamily="Georgia,serif" fontStyle="italic">{track.venue}</text>
      {index===0 && <g transform="rotate(21 220 300)">
        <path d="M162 231 Q94 185 73 254 C63 287 96 304 63 332 Q-8 399 55 466 H347 Q397 360 312 331 C285 310 326 273 293 239 Q264 214 222 235 Z"/>
        <path d="M174 112h38l11 219h-61z"/>
        <circle cx="192" cy="321" r="40" fill="#d4a574"/>
        <circle cx="192" cy="321" r="36"/>
        {[0,1,2,3].map(i=><path key={i} d={`M${181+i*8} 112v280`} stroke="#f5ebe0" strokeWidth="1.8"/>)}
      </g>}
      {index===1 && Array.from({length:13},(_,i)=><ellipse key={i} cx={117+i*14} cy="286" rx="88" ry="149" fill="none" stroke="#14100c" strokeWidth="7" transform={`rotate(${i*7-42} 200 280)`}/>)}
      {index===2 && [0,1,2,3,4].map(i=><rect key={i} x={25+i*72} y={130+(i%3)*35} width="55" height="300" rx="27" transform="skewX(-9)"/>)}
      {index===3 && Array.from({length:20},(_,i)=><circle key={i} cx={40+(i%5)*80} cy={157+Math.floor(i/5)*78} r={14+((i*17)%25)}/>)}
    </g>
  </svg>
}

// Short original chord studies, independent of the tunes on the sleeves.
const studies = [
  [[40,55,59,62],[45,55,59,61],[38,54,57,64],[43,54,59,62]],
  [[41,57,60,64],[44,55,60,63],[43,53,58,62],[36,52,58,62]],
  [[38,53,60,64],[43,53,59,64],[41,52,57,60],[40,55,59,62]],
  [[46,57,62,65],[43,53,59,63],[48,58,62,63],[41,57,62,63]]
]

export default function Jazz({ instagram }: { instagram:string }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const audio = useRef<AudioContext | null>(null)
  const track = performances[index]
  const recording = recordings[track.venue]
  const [opened, setOpened] = useState(false)
  function stop() {
    setOpened(false)
    const ctx = audio.current
    audio.current = null
    if (ctx) void ctx.close()
    setPlaying(false)
  }
  useEffect(() => () => { void audio.current?.close() }, [])
  function choose(i:number) {
    stop()
    setIndex((i + performances.length) % performances.length)
  }
  async function play() {
    if (audio.current) return stop()
    setError(false)
    try {
      const ctx = new AudioContext()
      audio.current = ctx
      setPlaying(true)
      await ctx.resume()
      if (audio.current !== ctx) return
      const start = ctx.currentTime + .04
      studies[index].forEach((chord,bar) => {
        chord.forEach((note,voice) => {
          const osc = ctx.createOscillator()
          const gain = ctx.createGain()
          const time = start + bar*2 + voice*.055
          osc.type = voice ? 'sine' : 'triangle'
          osc.frequency.value = 440 * 2 ** ((note-69)/12)
          gain.gain.setValueAtTime(0,time)
          gain.gain.linearRampToValueAtTime(voice ? .065 : .10,time+.02)
          gain.gain.exponentialRampToValueAtTime(.0001,time+1.8)
          osc.connect(gain).connect(ctx.destination)
          if (bar===3 && voice===3) osc.onended = () => { if (audio.current===ctx) stop() }
          osc.start(time)
          osc.stop(time+1.81)
        })
      })
    } catch { stop(); setError(true) }
  }
  return <main className="jazz">
    <div className="stage">
      <div className="bio">
        <small>Jazz guitar & bass · London</small>
        <h1>Bhuwan<br/><em>Tamang</em></h1>
        <p>Jazz gives me freedom with responsibility. I can take a melody somewhere new, but I still have to listen to the band.</p>
        <div className="actions"><a href="#work">Explore the set ↓</a><a href={instagram}>Instagram ↗</a></div>
      </div>
      <div className="deck" role="group" aria-label="Performance sleeves">
        {recording && opened ? <div className="performance-player">
          <iframe key={recording.url} title={track.venue + ' on ' + recording.platform}
            src={recording.player} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        </div> : <div className="wax">
          <div className={playing?'disc spinning':'disc'} aria-hidden="true"><b style={{background:colours[index]}}>{numbers[index]}</b></div>
          <Sleeve key={index} index={index}/>
        </div>}
        <div className="controls">
          <button aria-label="Previous performance" onClick={()=>choose(index-1)}>←</button>
          <strong aria-live="polite">{numbers[index]} · {track.venue}</strong>
          <button aria-label="Next performance" onClick={()=>choose(index+1)}>→</button>
        </div>
        <p className="story" aria-live="polite">{track.description}</p>
        {recording ? <div className="preview">
          <button aria-expanded={opened} onClick={() => setOpened(!opened)}>
            {opened ? 'Close player' : '▶ Play performance'}
          </button>
          <a href={recording.url} target="_blank" rel="noopener noreferrer">Open on {recording.platform} ↗</a>
          {opened && <span>Press play or unmute in the player. If it doesn’t load, open the original post.</span>}
        </div> : <div className="preview"><button onClick={play}>{playing?'■ Stop':'▶ Play chord sketch'}</button>
          <span>{error?'Audio unavailable in this browser':'8s · Synthesised study, not a live recording'}</span>
        </div>}
      </div>
    </div>
    <section id="work">
      <small>Performance archive</small>
      <h2>The setlist</h2>
      <div className="crate">{performances.map((p,i)=>
        <button key={p.venue} aria-pressed={index===i} onClick={()=>{
          choose(i)
          document.querySelector('.deck')?.scrollIntoView({block:'center'})
        }}>
          <Sleeve index={i}/>
          <span>{p.venue}</span><small>{numbers[i]} / {p.type}</small>
        </button>)}</div>
    </section>
    <section>
      <small>Offstage</small><h2>Notes from Kathmandu</h2>
      {musicalJourney.slice(1).map(item=><article key={item.year}>
        <small>{item.year==='02'?'Education':'Community'}</small><h3>{item.title}</h3><p>{item.description}</p>
      </article>)}
      <a className="follow" href={instagram}>Follow @theblackjeans_bhuwan_tmg ↗</a>
    </section>
  </main>
}
