import { lazy, Suspense, useState } from 'react'
import { Box, Briefcase } from 'lucide-react'
import ProjectCard from '../components/ProjectCard'
import { PROJECTS, PROJECT_GROUPS } from '../data/projects'
import { useLanguage } from '../contexts/LanguageContext'

// three.js ağır, sadece model açılınca insin
const FlareBeacon3D = lazy(() => import('../components/FlareBeacon3D'))

export default function Projects() {
  const { lang, t } = useLanguage()
  const [showModel, setShowModel] = useState(false)

  return (
    <div className="min-h-screen pt-24 px-4 pb-12">
      <div className="max-w-6xl mx-auto space-y-16">
        <header>
          <h1 className="text-4xl md:text-5xl font-bold text-terminal-text neon-glow mb-3 flex items-center gap-3">
            <Briefcase size={28} aria-hidden="true" />
            <span>{t.projects.title}</span>
          </h1>
          <p className="text-gray-400">{t.projects.subtitle}</p>
        </header>

        {PROJECT_GROUPS.map((group) => (
          <section key={group.id} id={group.id}>
            <h2 className="text-2xl font-bold text-terminal-secondary mb-6">{group.title[lang]}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {PROJECTS.filter((project) => project.group === group.id).map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            {group.id === 'engineering' && (
              <div className="mt-6">
                {showModel ? (
                  <Suspense fallback={<p className="text-gray-400 font-mono">{t.loading}</p>}>
                    <FlareBeacon3D />
                  </Suspense>
                ) : (
                  <button
                    onClick={() => setShowModel(true)}
                    className="inline-flex items-center gap-2 px-4 py-3 border border-terminal-secondary text-terminal-secondary font-mono text-sm hover:bg-terminal-secondary hover:text-terminal-bg transition-colors"
                  >
                    <Box size={18} aria-hidden="true" />
                    {t.projects.openModel}
                  </button>
                )}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
