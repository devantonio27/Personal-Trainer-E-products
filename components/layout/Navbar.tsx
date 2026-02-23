import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function Navbar() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-16 py-5 bg-brand-black/88 backdrop-blur-md border-b border-white/5">
      <Link href="/" className="font-display text-2xl tracking-widest">
        PERSONAL<span className="text-brand-accent">.</span>PT
      </Link>
      <ul className="hidden md:flex gap-10 list-none">
        {[
          { href: '/#produtos', label: 'Produtos' },
          { href: '/#sobre', label: 'Sobre' },
          { href: '/#como-funciona', label: 'Como funciona' },
          { href: '/#depoimentos', label: 'Resultados' },
        ].map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className="text-brand-muted hover:text-white text-xs uppercase tracking-widest font-medium transition-colors">
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        {user ? (
          <>
            <Link
              href="/dashboard"
              className="bg-brand-accent text-brand-black text-xs font-bold uppercase tracking-widest px-5 py-2.5 hover:bg-[#d4ff3d] transition-colors"
            >
              Minha área →
            </Link>
            <form action="/auth/logout" method="post">
              <button
                type="submit"
                className="text-brand-muted hover:text-white text-xs uppercase tracking-widest font-medium transition-colors"
              >
                Sair
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/auth/login" className="text-brand-muted hover:text-white text-xs uppercase tracking-widest font-medium transition-colors">Entrar</Link>
            <Link href="/#produtos" className="bg-brand-accent text-brand-black text-xs font-bold uppercase tracking-widest px-5 py-2.5 hover:bg-[#d4ff3d] transition-colors">Ver produtos</Link>
          </>
        )}
      </div>
    </nav>
  )
}
