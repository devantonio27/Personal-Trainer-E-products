// ── Produto ───────────────────────────────────────
export type ProductType = "ebook" | "plan" | "combo";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;          // em centavos
  type: ProductType;
  file_url?: string;      // URL do arquivo no Supabase Storage
  active: boolean;
  created_at: string;
}

// ── Usuário / Perfil ──────────────────────────────
export interface Profile {
  id: string;             // mesmo ID do auth.users do Supabase
  email: string;
  full_name: string | null;
  created_at: string;
}

// ── Compra ────────────────────────────────────────
export type PurchaseStatus = "pending" | "approved" | "rejected" | "cancelled";

export interface Purchase {
  id: string;
  user_id: string;
  product_id: string;
  status: PurchaseStatus;
  mp_payment_id: string | null;   // ID retornado pelo Mercado Pago
  amount: number;                 // em centavos
  created_at: string;
  product?: Product;              // join opcional
}

// ── Checkout ──────────────────────────────────────
export interface CheckoutPayload {
  product_id: string;
  user_email: string;
  user_name: string;
}

export interface CheckoutResponse {
  init_point: string;   // URL de redirect para o MP
  purchase_id: string;
}
