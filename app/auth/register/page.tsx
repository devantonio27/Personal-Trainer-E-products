'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'

export default function RegisterPage() {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ full_name: '', email: '', password: '' })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.auth.signUp({
      email:    form.email,
      password: form.password,
      options:  { data: { full_name: form.full_name } },
    })
    if (error) { toast.error(error.message) }
    else { toast.success('Conta criada! Verifique seu e-mail.'); router.push('/auth/login') }
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-brand-black flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <Link href="/" className="font-display text-3xl tracking-widest">
            CARLOS<span className="text-brand-accent">.</span>PT
          </Link>
          <p className="text-brand-muted text-sm mt-3">Crie sua conta gratuita</p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {[
            { label: 'Nome completo', key: 'full_name', type: 'text',     placeholder: 'Seu nome' },
            { label: 'E-mail',        key: 'email',     type: 'email',    placeholder: 'seu@email.com' },
            { label: 'Senha',         key: 'password',  type: 'password', placeholder: '••••••••' },
          ].map(({ label, key, type, placeholder }) => (
            <div key={key}>
              <label className="text-xs uppercase tracking-widest text-brand-muted block mb-2">{label}</label>
              <input type={type} required value={form[key as keyof typeof form]}
                onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                className="w-full bg-brand-gray border border-white/10 text-white px-4 py-3 rounded text-sm focus:outline-none focus:border-brand-accent transition-colors"
                placeholder={placeholder} />
            </div>
          ))}
          <button type="submit" disabled={loading}
            className="w-full bg-brand-accent text-brand-black font-bold uppercase tracking-widest py-3 text-sm hover:bg-[#d4ff3d] transition-colors disabled:opacity-50 mt-2">
            {loading ? 'Criando conta...' : 'Criar conta →'}
          </button>
        </form>
        <p className="text-center text-brand-muted text-sm mt-6">
          Já tem conta?{' '}
          <Link href="/auth/login" className="text-brand-accent hover:underline">Entrar</Link>
        </p>
      </div>
    </main>
  )
}
