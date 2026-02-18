const fs = require('fs')
const path = require('path')
const pdf = require('pdf-parse')

const pdfPath = path.join(__dirname, '..', 'data', 'profile.pdf')
const outPath = path.join(__dirname, '..', 'data', 'profile.json')

if (!fs.existsSync(pdfPath)){
  console.error('No profile PDF found at', pdfPath)
  process.exit(1)
}

const dataBuffer = fs.readFileSync(pdfPath)

pdf(dataBuffer).then(function(data) {
  const text = data.text || ''
  console.log('Extracted PDF text length:', text.length)

  // Heuristic section headings
  const headings = ['Summary','About','Experience','Work Experience','Professional Experience','Education','Skills','Projects','Certifications','Awards','Contact','Email','Phone']

  const profile = { 
    raw: text.slice(0, 500), 
    summary: '', 
    about: '', 
    experience: [], 
    education: [], 
    skills: [], 
    projects: [] 
  }

  const normalized = text.replace(/\r/g, '\n')

  // Improved block finder with case-insensitive and flexible spacing
  const findBlock = (name) => {
    const patterns = [
      new RegExp('\\n\\s*' + name + '\\s*\\n', 'i'),
      new RegExp('\\n' + name + '\\s*\\n', 'i'),
      new RegExp('^\\s*' + name + '\\s*\\n', 'im')
    ]
    let match = null
    for (const pattern of patterns) {
      match = normalized.match(pattern)
      if (match) break
    }
    
    if (!match) return null
    
    const start = match.index + match[0].length
    let nextIdx = normalized.length
    
    for (const h of headings){
      for (const pattern of [
        new RegExp('\\n\\s*' + h + '\\s*\\n', 'i'),
        new RegExp('\\n' + h + '\\s*\\n', 'i')
      ]) {
        const mm = normalized.slice(start).match(pattern)
        if (mm){
          const idx = start + mm.index
          if (idx < nextIdx && idx > start) nextIdx = idx
        }
      }
    }
    
    const block = normalized.slice(start, nextIdx).trim()
    return block.length > 0 ? block : null
  }

  // Extract sections
  profile.summary = findBlock('Summary') || findBlock('Professional Summary') || ''
  profile.about = findBlock('About') || findBlock('Professional') || ''

  const expBlock = findBlock('Experience') || findBlock('Work Experience') || findBlock('Professional Experience')
  if (expBlock){
    profile.experience = expBlock
      .split(/\n(?=[A-Z])/)
      .map(s => s.trim())
      .filter(s => s.length > 0)
  }

  const eduBlock = findBlock('Education')
  if (eduBlock){
    profile.education = eduBlock
      .split(/\n(?=[A-Z])/)
      .map(s => s.trim())
      .filter(s => s.length > 0)
  }

  const skillsBlock = findBlock('Skills') || findBlock('Technical Skills')
  if (skillsBlock){
    profile.skills = skillsBlock
      .split(/[\n,;]/)
      .map(s => s.replace(/^[•\-\*\s]+/, '').trim())
      .filter(s => s.length > 2 && s.length < 100)
  }

  const projectsBlock = findBlock('Projects')
  if (projectsBlock){
    profile.projects = projectsBlock
      .split(/\n(?=[A-Z])/)
      .map(s => s.trim())
      .filter(s => s.length > 0)
  }

  // Fallback: use first few lines as summary if empty
  if (!profile.summary){
    const lines = normalized.split('\n').filter(l => l.trim().length > 0)
    profile.summary = lines.slice(0, 5).join(' ').slice(0, 300)
  }

  console.log('Parsed sections - summary:', profile.summary.length, 'exp:', profile.experience.length, 'edu:', profile.education.length, 'skills:', profile.skills.length)
  
  fs.writeFileSync(outPath, JSON.stringify(profile, null, 2), 'utf8')
  console.log('profile.json written to', outPath)
}).catch(err => {
  console.error('pdf parse error', err)
  process.exit(1)
})
