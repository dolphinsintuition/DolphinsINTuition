import Link from 'next/link'
import CookieSettingsLink from './CookieSettingsLink'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/30">
        <div className="flex items-center gap-2">
          <span className="gradient-text font-display font-semibold">DolphinsIntuition</span>
          <span>— Listening at the edge of language.</span>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          <a href="https://huggingface.co/dolphinsintuition" target="_blank" rel="noopener" className="hover:text-teal-bio transition-colors">HuggingFace</a>
          <a href="https://github.com/dolphinsintuition" target="_blank" rel="noopener" className="hover:text-teal-bio transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/company/dolphins-intuition/" target="_blank" rel="noopener" className="hover:text-teal-bio transition-colors">LinkedIn</a>
          <a href="https://x.com/DolphinsIntuition" target="_blank" rel="noopener" className="hover:text-teal-bio transition-colors">X</a>
          <a href="https://www.youtube.com/@DolphinsIntuition" target="_blank" rel="noopener" className="hover:text-teal-bio transition-colors">YouTube</a>
          <a href="https://dolphinsintuition.substack.com/" target="_blank" rel="noopener" className="hover:text-teal-bio transition-colors">Substack</a>
          <Link href="/blog/" className="hover:text-teal-bio transition-colors">Blog</Link>
          <Link href="/videos/" className="hover:text-teal-bio transition-colors">Videos</Link>
          <Link href="/privacy/" className="hover:text-teal-bio transition-colors">Privacy</Link>
          <Link href="/cookies/" className="hover:text-teal-bio transition-colors">Cookies</Link>
          <CookieSettingsLink className="hover:text-teal-bio transition-colors" />
        </div>
        <span>© 2026 Dolphins Intuition</span>
      </div>
    </footer>
  )
}
