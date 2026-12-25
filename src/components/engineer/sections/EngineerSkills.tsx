import { skills } from '../../../data/engineer'

export function EngineerSkills() {
  return (
    <section id="skills">
      <p className="section-label">// skills</p>
      <h2 className="section-title">Tools I use</h2>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,210px),1fr))', gap:'2rem'}}>
        {skills.map(skill => (
          <div key={skill.name} style={{borderTop:'1px solid var(--accent)', paddingTop:'1rem'}}>
            <h3>{skill.name}</h3>
            <p>{skill.category}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
