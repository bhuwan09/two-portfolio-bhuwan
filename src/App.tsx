import Jazz from './Jazz'
import { projects, skills, certifications } from './data/engineer'
import { performances, musicalJourney } from './data/musician'

const email = 'bhuwan1995tamang@gmail.com'
const socials: [string, string][] = [['Instagram', 'https://www.instagram.com/theblackjeans_bhuwan_tmg/']]
const mode = new URLSearchParams(location.search).get('mode')
const music = mode === 'musician'
const home = !music && mode !== 'engineer'
const engineerUrl = '?mode=engineer'
const musicUrl = '?mode=musician'

function Arrow() {
  return <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 20 20 4M5 4h15v15" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
}

// A family of curves drawn like strings crossing a soundboard.
function Print() {
  return <svg className="print" viewBox="0 0 520 610" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="520" height="610" fill="var(--plate)" />
    <circle cx="337" cy="170" r="108" fill="var(--sun)" />
    <g fill="none" stroke="var(--line)" strokeWidth="1.15">
      {Array.from({length: 91}, (_, i) => {
        const t = i / 90
        return <path key={i} d={music
          ? `M-20 ${70+i*6} C180 ${780-t*530} 280 ${-220+t*770} 550 ${300+i*4}`
          : home
          ? `M${-300+i*7} 640 C${580-t*500} ${520-i*3} ${-160+t*220} ${180+i*4} ${170+i*6} -20`
          : `M-10 ${240+i*4} L${150+i*2} ${70+i*5} L${300+i*2} ${410-i*3} L540 ${150+i*6}`} />
      })}
    </g>
    <g stroke="var(--line)" strokeWidth="1.5">
      {Array.from({length:6},(_,i)=><path key={i} d={`M${395+i*10} 0v610`} />)}
    </g>
  </svg>
}

function Links() {
  return <div className="links">
    {(home ? [['Software engineering', engineerUrl], ['Jazz guitar', musicUrl]]
      : music ? [...socials, ['Performances', '#work']]
      : [['Selected projects', '#work'], ['Email me', 'mailto:'+email]]).map(([label,url]) =>
      <a key={url} href={url}>{label}<Arrow /></a>)}
  </div>
}

function Work() {
  return <section id="work">
    <h2>{music ? 'Performances' : 'Selected projects'}</h2>
    {music ? performances.map(p => <article key={p.venue}>
      <small>{p.type} {p.date && ' / '+p.date}</small><h3>{p.venue}</h3><p>{p.description}</p>
    </article>) : projects.map(p => <article key={p.id}>
      <small>{p.stack.join(' / ')}</small>
      <h3><a href={p.github}>{p.title} <Arrow /></a></h3><p>{p.description}</p>
    </article>)}
    <h2>{music ? 'Beyond the stage' : 'Education'}</h2>
    {music ? musicalJourney.slice(1).map(item => <article key={item.title}>
      <small>{item.year === '02' ? 'Teaching' : 'Community'}</small><h3>{item.title}</h3><p>{item.description}</p>
    </article>) : certifications.map(c => <article key={c.name}>
      <small>{c.year}</small><h3>{c.name}</h3><p>{c.issuer}</p>
    </article>)}
    {!music && <><h2>Tools I use</h2><div className="tools">{skills.map(s =>
      <div key={s.name}><h3>{s.name}</h3><p>{s.category}</p></div>)}</div></>}
  </section>
}

export default function App() {
  return <div className={home ? 'home' : music ? 'music' : 'engineer'}>
    <div className="page">
      <header>
        <a className="mark" href="./" aria-label="Bhuwan Tamang home">BT<span>.</span></a>
        <nav aria-label="Portfolios">
          <a aria-current={mode === 'engineer' ? 'page' : undefined} href={engineerUrl}>Engineering</a>
          <a aria-current={music ? 'page' : undefined} href={musicUrl}>Music</a>
        </nav>
      </header>
      {music ? <Jazz instagram={socials[0][1]} /> : <main>
        <div className="hero">
          <div className="intro">
            <small>{home ? 'London, UK' : music ? 'Jazz guitarist & educator' : 'Software engineer'}</small>
            <h1>Bhuwan<br/><em>Tamang</em></h1>
            <p>{home ? 'I build software and play jazz guitar. My work spans backend engineering, data analytics and music education.'
              : music ? 'I play guitar and bass. Jazz gives me freedom with responsibility. I can take a melody somewhere new, but I still have to listen to the band.'
              : 'I build backend services with Java and PostgreSQL. My research explores how much we can trust a machine learning model’s predictions.'}</p>
            <Links />
          </div>
          <Print />
        </div>
        {!home && <Work />}
      </main>}
      <footer>
        <small>© {new Date().getFullYear()} Bhuwan Tamang</small>
        {home ? <span>London / Kathmandu</span> : music ? socials.map(([name,url])=><a href={url} key={url}>{name} <Arrow /></a>) :
          <><a href="https://github.com/bhuwan09">GitHub <Arrow /></a><a href={'mailto:'+email}>{email} <Arrow /></a></>}
      </footer>
    </div>
  </div>
}
