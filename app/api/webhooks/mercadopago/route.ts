import { NextRequest, NextResponse } from "next/server";
import { getMercadoPago } from "@/lib/mercadopago";
import { supabaseAdmin } from "@/lib/supabase";

/**
 * Webhook do Mercado Pago
 * O MP envia um POST aqui a cada mudança de status de pagamento.
 * Docs: https://www.mercadopago.com.br/developers/pt/docs/notifications/webhooks
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // O MP envia { type: "payment", data: { id: "..." } }
    if (body.type !== "payment") {
      return NextResponse.json({ ok: true });
    }

    const paymentId = body.data?.id;
    if (!paymentId) return NextResponse.json({ ok: true });

    // Buscar detalhes do pagamento na API do MP
    const mp = getMercadoPago();
    const payment = await mp.payment.get({ id: paymentId });

    const purchaseId = payment.external_reference; // ID da nossa purchase
    const mpStatus = payment.status; // approved | rejected | pending | ...

    // Mapear status do MP para o nosso
    const statusMap: Record<string, string> = {
      approved: "approved",
      rejected: "rejected",
      cancelled: "cancelled",
      pending: "pending",
      in_process: "pending",
    };

    const ourStatus = statusMap[mpStatus ?? ""] ?? "pending";

    const db = supabaseAdmin();

    // Atualizar status da compra
    const { error } = await db
      .from("purchases")
      .update({
        status: ourStatus,
        mp_payment_id: String(paymentId),
      })
      .eq("id", purchaseId);

    if (error) {
      console.error("[webhook] erro ao atualizar purchase:", error);
      return NextResponse.json({ error: "db error" }, { status: 500 });
    }

    // Se aprovado: garantir que o user_id está vinculado
    // (caso o usuário ainda não tinha conta quando comprou)
    if (ourStatus === "approved") {
      const { data: purchase } = await db
        .from("purchases")
        .select("user_id, product_id")
        .eq("id", purchaseId)
        .single();

      console.log(`[webhook] compra ${purchaseId} aprovada`, purchase);
      // Aqui você pode disparar e-mail de boas-vindas, etc.
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[webhook]", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
