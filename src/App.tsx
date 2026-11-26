
import { useEffect, useState } from 'react'
import './App.css'

type Mode = 'Text to Video' | 'Image to Video' | 'Ad Creator' | 'Voice Studio'

type Project = {
  id: number
  title: string
  mode: string
  date: string
}

function App() {
  const [mode, setMode] = useState<Mode>('Text to Video')
  const [prompt, setPrompt] = useState('')
  const [projectName, setProjectName] = useState('')
  const [ratio, setRatio] = useState('16:9')
  const [duration, setDuration] = useState('10 seconds')
  const [style, setStyle] = useState('Cinematic')
  const [image, setImage] = useState('')
  const [message, setMessage] = useState('')
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('digi-projects') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('digi-projects', JSON.stringify(projects))
  }, [projects])

  const modes: { name: Mode; icon: string; description: string }[] = [
    { name: 'Text to Video', icon: '✦', description: 'Create videos from a prompt' },
    { name: 'Image to Video', icon: '▧', description: 'Animate your images' },
    { name: 'Ad Creator', icon: '◈', description: 'Create promotional ads' },
    { name: 'Voice Studio', icon: '♫', description: 'Prepare voiceover scripts' },
  ]

  const handleImage = (file?: File) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setMessage('Please select an image file.')
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setMessage('Please choose an image smaller than 10 MB.')
      return
    }
    setImage(URL.createObjectURL(file))
    setMessage('')
  }

  const createProject = () => {
    if (!prompt.trim()) {
      setMessage('Please describe what you want to create first.')
      return
    }

    const project: Project = {
      id: Date.now(),
      title: projectName.trim() || prompt.trim().slice(0, 42),
      mode,
      date: new Date().toLocaleDateString(),
    }

    setProjects((current) => [project, ...current])
    setMessage('Project brief saved! AI video rendering is not connected yet.')
  }

  const downloadBrief = () => {
    const content = [
      'DiGi AI Studio — Project Brief',
      `Project: ${projectName || 'Untitled project'}`,
      `Mode: ${mode}`,
      `Aspect ratio: ${ratio}`,
      `Duration: ${duration}`,
      `Style: ${style}`,
      '',
      'Prompt:',
      prompt,
    ].join('\n')

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'digi-ai-project-brief.txt'
    link.click()
    URL.revokeObjectURL(url)
    setMessage('Your project brief has been downloaded.')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">D</div>
          <div>
            <strong>DiGi AI Studio</strong>
            <span>CREATIVE UNIVERSE</span>
          </div>
        </div>

        <button className="new-project" onClick={() => {
          setMode('Text to Video')
          setPrompt('')
          setProjectName('')
          setImage('')
          setMessage('')
        }}>
          <span>＋</span> New creation
        </button>

        <div className="nav-label">WORKSPACE</div>
        {modes.map((item) => (
          <button
            key={item.name}
            className={`nav-item ${mode === item.name ? 'active' : ''}`}
            onClick={() => {
              setMode(item.name)
              setMessage('')
            }}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.name}</span>
            {mode === item.name && <span className="nav-dot" />}
          </button>
        ))}

        <div className="nav-label history-label">LIBRARY</div>
        <div className="library-note">
          <span>▤</span>
          <div>
            <strong>My projects</strong>
            <small>{projects.length} saved briefs</small>
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">DW</div>
          <div className="profile-text">
            <strong>DiGi Creator</strong>
            <small>Free workspace</small>
          </div>
          <span className="profile-menu">•••</span>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>{mode}</strong></div>
          <div className="topbar-right">
            <span className="free-badge">✦ FREE PLAN</span>
            <div className="top-avatar">D</div>
          </div>
        </header>

        <div className="page-content">
          <section className="welcome">
            <div>
              <div className="eyebrow"><span /> YOUR CREATIVE AI WORKSPACE</div>
              <h1>Imagine it. <span>Create it.</span></h1>
              <p>Turn your ideas into visual stories with DiGi AI Studio.</p>
            </div>
            <div className="welcome-art" aria-hidden="true">
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-core">✦</div>
              <div className="art-spark spark-one">✧</div>
              <div className="art-spark spark-two">✦</div>
            </div>
          </section>

          <section className="mode-section">
            <div className="section-heading">
              <div>
                <h2>Choose your creation</h2>
                <p>Select a tool to start making something amazing.</p>
              </div>
            </div>
            <div className="mode-grid">
              {modes.map((item) => (
                <button
                  key={item.name}
                  className={`mode-card ${mode === item.name ? 'selected' : ''}`}
                  onClick={() => {
                    setMode(item.name)
                    setMessage('')
                  }}
                >
                  <div className="mode-card-icon">{item.icon}</div>
                  <strong>{item.name}</strong>
                  <small>{item.description}</small>
                  <span className="card-arrow">↗</span>
                </button>
              ))}
            </div>
          </section>

          <section className="creator-section">
            <div className="creator-main">
              <div className="section-heading">
                <div>
                  <h2>{mode}</h2>
                  <p>
                    {mode === 'Text to Video' && 'Describe your idea and prepare a video brief.'}
                    {mode === 'Image to Video' && 'Upload an image and describe how it should move.'}
                    {mode === 'Ad Creator' && 'Plan a promotional video for your brand or business.'}
                    {mode === 'Voice Studio' && 'Prepare a script for your next voiceover.'}
                  </p>
                </div>
                <span className="step-label">01 / CREATE</span>
              </div>

              <label className="field-label" htmlFor="projectName">PROJECT NAME</label>
              <input
                id="projectName"
                className="text-input"
                placeholder="Give your creation a name..."
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />

              {mode === 'Image to Video' && (
                <div className="upload-area">
                  <input
                    id="imageUpload"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImage(e.target.files?.[0])}
                    hidden
                  />
                  {image ? (
                    <div className="image-preview">
                      <img src={image} alt="Your uploaded image" />
                      <button className="remove-image" onClick={() => setImage('')}>Remove image</button>
                    </div>
                  ) : (
                    <label htmlFor="imageUpload" className="upload-prompt">
                      <span className="upload-icon">＋</span>
                      <strong>Upload your image</strong>
                      <small>JPG, PNG or WEBP · Maximum 10 MB</small>
                      <span className="browse-button">Browse files</span>
                    </label>
                  )}
                </div>
              )}

              <label className="field-label" htmlFor="prompt">
                {mode === 'Voice Studio' ? 'VOICEOVER SCRIPT / IDEA' : 'DESCRIBE YOUR IDEA'}
              </label>
              <textarea
                id="prompt"
                className="prompt-input"
                placeholder={
                  mode === 'Ad Creator'
                    ? 'Describe your brand, product, target audience and the advertisement you want to create...'
                    : mode === 'Voice Studio'
                    ? 'Write or paste your voiceover script here...'
                    : mode === 'Image to Video'
                    ? 'Describe how you want your image to move. Example: slow camera push-in, flowing hair, cinematic lighting...'
                    : 'A cinematic scene of a futuristic city at sunset, glowing lights, a camera slowly moving through the streets...'
                }
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={6}
              />
              <div className="prompt-footer">
                <span>✦ Be descriptive for better creative direction</span>
                <span>{prompt.length} characters</span>
              </div>

              <div className="settings-grid">
                <div>
                  <label className="field-label" htmlFor="style">VISUAL STYLE</label>
                  <select id="style" value={style} onChange={(e) => setStyle(e.target.value)}>
                    <option>Cinematic</option>
                    <option>Realistic</option>
                    <option>3D Animation</option>
                    <option>Commercial</option>
                    <option>Anime</option>
                    <option>Minimal</option>
                  </select>
                </div>
                <div>
                  <label className="field-label" htmlFor="ratio">ASPECT RATIO</label>
                  <select id="ratio" value={ratio} onChange={(e) => setRatio(e.target.value)}>
                    <option>16:9</option>
                    <option>9:16</option>
                    <option>1:1</option>
                    <option>4:5</option>
                  </select>
                </div>
                <div>
                  <label className="field-label" htmlFor="duration">DURATION</label>
                  <select id="duration" value={duration} onChange={(e) => setDuration(e.target.value)}>
                    <option>5 seconds</option>
                    <option>10 seconds</option>
                    <option>15 seconds</option>
                    <option>30 seconds</option>
                  </select>
                </div>
              </div>

              <div className="action-row">
                <button className="secondary-button" onClick={downloadBrief}>↓ Download brief</button>
                <button className="primary-button" onClick={createProject}>
                  Save project brief <span>→</span>
                </button>
              </div>
              {message && <div className="status-message">{message}</div>}
            </div>

            <aside className="preview-panel">
              <div className="preview-heading">
                <strong>CREATION PREVIEW</strong>
                <span className="preview-status"><i /> DRAFT</span>
              </div>
              <div className={`preview-screen ratio-${ratio.replace(':', '-')}`}>
                {image && mode === 'Image to Video' ? (
                  <img src={image} alt="Preview" />
                ) : (
                  <div className="preview-empty">
                    <div className="preview-symbol">✦</div>
                    <strong>Your idea starts here</strong>
                    <span>Your creative preview will appear here</span>
                  </div>
                )}
              </div>
              <div className="preview-details">
                <div><span>MODE</span><strong>{mode}</strong></div>
                <div><span>STYLE</span><strong>{style}</strong></div>
                <div><span>FORMAT</span><strong>{ratio} · {duration}</strong></div>
              </div>
              <div className="preview-disclaimer">
                <span>ⓘ</span>
                AI rendering is not connected yet. This workspace currently saves your creative briefs.
              </div>
            </aside>
          </section>

          <section className="projects-section">
            <div className="section-heading">
              <div>
                <h2>Recent projects</h2>
                <p>Your saved creative briefs appear here.</p>
              </div>
              <span className="project-count">{projects.length} PROJECTS</span>
            </div>
            {projects.length === 0 ? (
              <div className="empty-projects">
                <span>▤</span>
                <strong>No projects yet</strong>
                <small>Your first saved project will show up here.</small>
              </div>
            ) : (
              <div className="project-list">
                {projects.map((project) => (
                  <div className="project-row" key={project.id}>
                    <div className="project-file">✦</div>
                    <div className="project-info">
                      <strong>{project.title}</strong>
                      <small>{project.mode} · {project.date}</small>
                    </div>
                    <span className="saved-label">BRIEF SAVED</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          <footer className="footer">
            <span>© 2026 DiGi AI Studio</span>
            <span>Made for creators, by creators. <b>✦</b></span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
