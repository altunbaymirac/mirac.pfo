import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

function ProjectLink({ link, lang }) {
  const className = 'inline-flex items-center gap-2 px-3 py-2 border border-terminal-text text-terminal-text text-sm font-mono hover:bg-terminal-text hover:text-terminal-bg focus-visible:bg-terminal-text focus-visible:text-terminal-bg transition-colors'

  return link.href.startsWith('/') ? (
    <Link to={link.href} className={className}>
      {link.label[lang]}
      <ArrowRight size={14} aria-hidden="true" />
    </Link>
  ) : (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {link.label[lang]}
      <ExternalLink size={14} aria-hidden="true" />
    </a>
  )
}

// `wide`: geniş ekranda görsel solda, metin sağda
export default function ProjectCard({ project, wide = false, showImage = true }) {
  const { lang } = useLanguage()
  const facts = [
    project.role && { label: lang === 'en' ? 'Role' : 'Rolüm', value: project.role[lang] },
    project.result && { label: lang === 'en' ? 'Outcome' : 'Sonuç', value: project.result[lang] }
  ].filter(Boolean)

  return (
    <article className={`bg-terminal-darker border border-terminal-text/30 hover:border-terminal-text transition-colors h-full flex flex-col ${wide ? 'lg:grid lg:grid-cols-2' : ''}`}>
      {showImage && project.image && (
        <img
          src={project.image}
          alt={project.imageAlt[lang]}
          loading="lazy"
          className={`w-full object-cover aspect-[16/9] ${wide ? 'object-left-top lg:h-full lg:aspect-auto' : ''}`}
        />
      )}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-xs font-mono text-terminal-accent mb-2">{project.tag[lang]}</p>
        <h3 className={`font-bold text-terminal-text mb-3 ${wide ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}>{project.name}</h3>
        <p className="text-gray-300 text-sm leading-relaxed mb-4">{project.description[lang]}</p>

        {facts.length > 0 && (
          <dl className="text-sm space-y-1 mb-4">
            {facts.map((fact) => (
              <div key={fact.label} className="flex gap-2">
                <dt className="text-terminal-secondary shrink-0">{fact.label}:</dt>
                <dd className="text-gray-300">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <p className="text-xs font-mono text-gray-400 mb-5">{project.tech.join(' / ')}</p>

        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-auto">
            {project.links.map((link) => <ProjectLink key={link.href} link={link} lang={lang} />)}
          </div>
        )}
      </div>
    </article>
  )
}
