import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { formatPrice } from '@/lib/utils'
import type { Purchase } from '@/types'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Download, CheckCircle, Clock } from 'lucide-react'

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { payment?: string }
}) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth/login')

  const { data: purchases } = await supabase
    .from('purchases')
    .select('*, product:products(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const approved = (purchases as Purchase[])?.filter(p => p.status === 'approved') ?? []
  const pending  = (purchases as Purchase[])?.filter(p => p.status === 'pending')  ?? []

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16 px-4 md:px-16 max-w-5xl mx-auto">

        {searchParams.payment === 'success' && (
          <div className="mb-8 p-4 bg-brand-accent/10 border border-brand-accent/30 rounded text-brand-accent flex items-center gap-3">
            <CheckCircle size={20} />
            <span className="font-medium">Pagamento confirmado! Seus produtos estão disponíveis abaixo.</span>
          </div>
        )}

        {searchParams.payment === 'pending' && (
          <div className="mb-8 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded text-yellow-400 flex items-center gap-3">
            <Clock size={20} />
            <span className="font-medium">Pagamento em processamento. Você receberá acesso em breve.</span>
          </div>
        )}

        <div className="mb-10">
          <p className="text-xs tracking-widest uppercase text-brand-accent mb-1">Área do cliente</p>
          <h1 className="font-display text-5xl tracking-wide">
            OLÁ, <span className="text-brand-accent">
              {(user.user_metadata?.full_name as string)?.split(' ')[0]?.toUpperCase() ?? 'ALUNO'}
            </span>
          </h1>
        </div>

        {/* Produtos aprovados */}
        <section className="mb-12">
          <h2 className="font-display text-2xl tracking-wider mb-5 text-brand-muted">
            MEUS PRODUTOS ({approved.length})
          </h2>

          {approved.length === 0 ? (
            <div className="border border-white/10 rounded p-10 text-center text-brand-muted">
              <p className="font-display text-2xl mb-2">NENHUM PRODUTO AINDA</p>
              <p className="text-sm mb-6">Confira nosso catálogo e comece sua transformação.</p>
              <a href="/#produtos" className="inline-block bg-brand-accent text-brand-black font-bold text-sm uppercase tracking-widest px-6 py-3">
                Ver produtos →
              </a>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {approved.map((purchase) => (
                <PurchaseCard key={purchase.id} purchase={purchase} supabase={supabase} />
              ))}
            </div>
          )}
        </section>

        {/* Pendentes */}
        {pending.length > 0 && (
          <section>
            <h2 className="font-display text-2xl tracking-wider mb-5 text-brand-muted">
              AGUARDANDO PAGAMENTO ({pending.length})
            </h2>
            <div className="flex flex-col gap-3">
              {pending.map((p) => (
                <div key={p.id} className="flex items-center gap-4 p-5 bg-brand-gray border border-white/6 rounded">
                  <Clock size={20} className="text-yellow-400 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-semibold">{p.product?.name}</p>
                    <p className="text-xs text-brand-muted mt-0.5">{formatPrice(p.amount)} · Aguardando confirmação</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}

async function PurchaseCard({ purchase, supabase }: { purchase: Purchase; supabase: ReturnType<typeof createClient> }) {
  const { data } = await supabase.storage
    .from('products')
    .createSignedUrl(purchase.product?.file_url ?? '', 3600)

  const icon = purchase.product?.type === 'ebook' ? '📘' : purchase.product?.type === 'plan' ? '🏋️' : '⚡'

  return (
    <div className="flex items-center gap-4 p-5 bg-brand-gray border border-white/8 rounded hover:border-white/15 transition-colors">
      <div className="w-12 h-12 bg-brand-accent/10 border border-brand-accent/20 rounded flex items-center justify-center flex-shrink-0 text-xl">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold truncate">{purchase.product?.name}</p>
        <p className="text-xs text-brand-muted mt-0.5 uppercase tracking-wide">
          {purchase.product?.type === 'ebook' ? 'E-book · PDF' : purchase.product?.type === 'plan' ? 'Plano de treino' : 'Combo'}
        </p>
      </div>
      <div className="flex items-center gap-3 flex-shrink-0">
        <CheckCircle size={16} className="text-brand-accent" />
        {data?.signedUrl ? (
          <a href={data.signedUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 bg-brand-accent text-brand-black text-xs font-bold uppercase tracking-wider px-4 py-2 hover:bg-[#d4ff3d] transition-colors">
            <Download size={14} /> Baixar
          </a>
        ) : (
          <span className="text-xs text-brand-muted">Arquivo indisponível</span>
        )}
      </div>
    </div>
  )
}
