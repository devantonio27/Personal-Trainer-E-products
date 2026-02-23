import MercadoPago from "mercadopago";

// Instância singleton do SDK
let _mp: MercadoPago | null = null;

export function getMercadoPago(): MercadoPago {
  if (!_mp) {
    _mp = new MercadoPago(process.env.MERCADOPAGO_ACCESS_TOKEN!, {
      locale: "pt-BR",
    });
  }
  return _mp;
}
