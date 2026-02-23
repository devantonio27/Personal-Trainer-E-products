'use client'
import { useRouter } from 'next/navigation'
import { formatPrice, productTypeLabel } from '@/lib/utils'
import type { Product } from '@/types'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { useState } from 'react'

export default function ProductsSection({ products }: { products: Product[] }) {
  return (
    <section id="produtos" className="py-0">
      <div className="flex items-end justify-between px-8 md:px-16 pt-20 pb-10">
        <div>
          <p className="text-xs uppercase tracking-widest text-brand-accent mb-2">Produtos digitais</p>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] leading-none">ESCOLHA SEU<br />PROTOCOLO</h2>
        </div>
        <a href="#" className="text-brand-muted hover:text-white text-xs uppercase tracking-widest transition-colors pb-1">Ver todos →</a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-white/7 divide-x divide-white/7 mx-8 md:mx-16">
        {products.map(product => <ProductCard key={product.id} product={product} />)}
        {products.length === 0 && (
          <div className="col-span-3 p-16 text-center text-brand-muted">
            <p className="font-display text-2xl">PRODUTOS EM BREVE</p>
          </div>
        )}
      </div>
    </section>
  )
}

function ProductCard({ product }: { product: Product }) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)

  const icons: Record<string, string> = { ebook: '📘', plan: '🏋️', combo: '⚡' }

  async function handleBuy() {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/auth/login'); return }

    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: product.id }),
    })
    const data = await res.json()

    if (!res.ok) { toast.error(data.error ?? 'Erro ao processar compra'); setLoading(false); return }
    window.location.href = data.initPoint
  }

  return (
    <div className="bg-brand-black hover:bg-brand-gray transition-colors p-10 flex flex-col gap-4 group cursor-pointer" onClick={handleBuy}>
      <div className="w-11 h-11 bg-brand-accent/8 border border-brand-accent/18 rounded-lg flex items-center justify-center text-xl">{icons[product.type]}</div>
      <p className="text-xs uppercase tracking-widest text-brand-accent">{productTypeLabel[product.type]}</p>
      <h3 className="font-display text-2xl leading-tight tracking-wide">{product.name.toUpperCase()}</h3>
      <p className="text-sm text-brand-muted leading-relaxed flex-1">{product.description}</p>
      <div className="flex items-center justify-between pt-4 border-t border-white/7">
        <span className="font-display text-3xl tracking-wide">{formatPrice(product.price)}</span>
        <span className="text-xs uppercase tracking-widest text-brand-accent group-hover:text-white transition-colors">
          {loading ? 'Aguarde...' : 'Comprar →'}
        </span>
      </div>
    </div>
  )
}
