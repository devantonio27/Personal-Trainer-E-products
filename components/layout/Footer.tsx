import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-white/7 px-8 md:px-16 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="font-display text-xl tracking-widest">
        PERSONAL<span className="text-brand-accent">.</span>PT
      </div>
      <p className="text-brand-muted text-xs">© 2025 Personal Trainer</p>
      <div className="flex gap-6">
        {['Termos de uso', 'Privacidade', 'Suporte'].map(label => (
          <Link key={label} href="#" className="text-brand-muted hover:text-white text-xs uppercase tracking-wider transition-colors">{label}</Link>
        ))}
      </div>
    </footer>
  )
}
