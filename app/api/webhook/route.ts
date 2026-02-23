import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { getPayment } from '@/lib/mercadopago'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    console.log('[webhook] Recebido:', JSON.stringify(body))

    // MP envia type=payment quando um pagamento é processado
    if (body.type !== 'payment' || !body.data?.id) {
      return NextResponse.json({ ok: true })
    }

    const paymentId = String(body.data.id)

    // Buscar detalhes do pagamento na API do MP
    const payment = await getPayment(paymentId)

    const purchaseId    = payment.external_reference
    const mpStatus      = payment.status          // approved | rejected | pending | ...
    const mpStatusDetail = payment.status_detail

    console.log(`[webhook] Payment ${paymentId} | status: ${mpStatus} | purchase: ${purchaseId}`)

    if (!purchaseId) {
      console.error('[webhook] external_reference ausente')
      return NextResponse.json({ ok: true })
    }

    // Mapear status do MP para nosso status interno
    const statusMap: Record<string, string> = {
      approved:     'approved',
      rejected:     'rejected',
      cancelled:    'cancelled',
      pending:      'pending',
      in_process:   'pending',
      authorized:   'pending',
    }

    const internalStatus = statusMap[mpStatus ?? ''] ?? 'pending'

    // Atualizar compra no banco
    const admin = createAdminClient()
    const { error } = await admin
      .from('purchases')
      .update({
        status:        internalStatus,
        mp_payment_id: paymentId,
        updated_at:    new Date().toISOString(),
      })
      .eq('id', purchaseId)

    if (error) {
      console.error('[webhook] Erro ao atualizar compra:', error)
      return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
    }

    console.log(`[webhook] Compra ${purchaseId} atualizada → ${internalStatus} (${mpStatusDetail})`)
    return NextResponse.json({ ok: true })

  } catch (err) {
    console.error('[webhook] Erro:', err)
    // Retornar 200 para o MP não retentar
    return NextResponse.json({ ok: true })
  }
}
