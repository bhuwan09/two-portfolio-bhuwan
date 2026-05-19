import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const motionClose = String.fromCharCode(60, 47, 109, 111, 116, 105, 111, 110, 46, 100, 105, 118, 62)
const divClose = String.fromCharCode(60, 47, 100, 105, 118, 62)
const divOpen = String.fromCharCode(60, 100, 105, 118, 62)

const lineFixes = [
  ['src/components/WorldTransition.tsx', 73],
  ['src/components/engineer/sections/EngineerHero.tsx', 71],
  ['src/components/engineer/sections/EngineerProjects.tsx', 41],
  ['src/components/gateway/PersonalityGateway.tsx', 102],
  ['src/components/musician/sections/MusicianAudio.tsx', 57],
]

for (const [rel, lineNum] of lineFixes) {
  const fp = path.join(root, rel)
  const lines = fs.readFileSync(fp, 'utf8').split('\n')
  const idx = lineNum - 1
  if (lines[idx]?.includes(motionClose)) {
    lines[idx] = lines[idx].replace(motionClose, divClose)
    fs.writeFileSync(fp, lines.join('\n'))
    console.log('Fixed', rel, 'line', lineNum)
  } else {
    console.log('Skip:', rel, 'line', lineNum, JSON.stringify(lines[idx]?.trim()))
  }
}

const musicianAudio = path.join(root, 'src/components/musician/sections/MusicianAudio.tsx')
let audio = fs.readFileSync(musicianAudio, 'utf8')
audio = audio.replace('<TRACK_INFO>', divOpen)
audio = audio.replace('</TRACK_INFO_END>', divClose)
fs.writeFileSync(musicianAudio, audio)
console.log('Fixed MusicianAudio track info placeholders')
