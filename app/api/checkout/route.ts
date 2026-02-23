import { NextRequest, NextResponse } from 'next/server'
import { createClient, createAdminClient } from '@/lib/supabase/server'
import { createPreference } from '@/lib/mercadopago'

export async function POST(req: NextRequest) {
  try {
    const { productId } = await req.json()
    if (!productId) return NextResponse.json({ error: 'productId obrigatório' }, { status: 400 })

    // 1. Verificar usuário autenticado
    const supabase = createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })

    // 2. Buscar produto
    const { data: product } = await supabase
      .from('products').select('*').eq('id', productId).eq('is_active', true).single()
    if (!product) return NextResponse.json({ error: 'Produto não encontrado' }, { status: 404 })

    // 3. Verificar compra duplicada
    const { data: existingPurchase } = await supabase
      .from('purchases').select('id').eq('user_id', user.id)
      .eq('product_id', productId).eq('status', 'approved').maybeSingle()
    if (existingPurchase) return NextResponse.json({ error: 'Você já possui este produto' }, { status: 409 })

    // 4. Criar compra pendente
    const admin = createAdminClient()
    const { data: purchase } = await admin
      .from('purchases')
      .insert({ user_id: user.id, product_id: productId, amount: product.price, status: 'pending' })
      .select().single()
    if (!purchase) return NextResponse.json({ error: 'Erro ao criar compra' }, { status: 500 })

    // 5. Criar preferência no Mercado Pago
    const { preferenceId, initPoint } = await createPreference({
      product, purchaseId: purchase.id, buyerEmail: user.email!,
    })

    // 6. Salvar preferenceId
    await admin.from('purchases').update({ mp_preference_id: preferenceId }).eq('id', purchase.id)

    return NextResponse.json({ preferenceId, initPoint })
  } catch (err) {
    console.error('[checkout]', err)
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
