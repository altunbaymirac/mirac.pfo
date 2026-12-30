import { Users } from 'lucide-react'
import { useVisitorCounter } from '../utils/firebase'
import { useLanguage } from '../contexts/LanguageContext'

export default function VisitorCounter() {
  const { count } = useVisitorCounter()
  const { lang } = useLanguage()

  // Keeps its height while loading, and stays empty if the count is unavailable
  return (
    <footer id="analytics" className="h-14 px-4 border-t border-terminal-border flex items-center justify-center gap-2 text-xs font-mono text-gray-400">
      {count > 0 && (
        <>
          <Users size={14} aria-hidden="true" />
          <span>{count.toLocaleString(lang === 'en' ? 'en-US' : 'tr-TR')} {lang === 'en' ? 'visits' : 'ziyaret'}</span>
        </>
      )}
    </footer>
  )
}
