# Personal PT — Site de E-products (Projeto Exemplo)

Site de venda de produtos digitais (e-books, planos de treino, consultorias) para **personal trainer**.

> ⚠️ Este projeto é um **exemplo base** que pode ser adaptado para qualquer personal trainer que queira vender produtos digitais com pagamento online e área do cliente.

---

## 🚀 Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** para estilização
- **Supabase** — banco de dados, autenticação e storage
- **Mercado Pago** — pagamentos (PIX, cartão, boleto)
- **Vercel** — deploy

---

## 🛠 Como rodar localmente

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Copie o `.env.example` para `.env.local` e preencha as chaves:

```bash
cp .env.example .env.local
```

| Variável                             | Onde encontrar                    |
| ------------------------------------ | --------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`           | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`      | Supabase → Project Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY`          | Supabase → Project Settings → API |
| `MERCADOPAGO_ACCESS_TOKEN`           | MP Devs → Credenciais → Produção  |
| `NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY` | MP Devs → Credenciais → Produção  |

### 3. Configurar o banco de dados

No painel do Supabase, vá em **SQL Editor** e execute o arquivo:

```
lib/supabase-schema.sql
```

Isso cria as tabelas `profiles`, `products` e `purchases`, configura o RLS e insere produtos de exemplo.

### 4. Adicionar a foto do Carlos

Coloque a foto principal em:

```
public/personal.jpg
```

### 5. Rodar o projeto

```bash
npm run dev
```

Acesse: http://localhost:3000

---

## Estrutura do projeto

```
carloslessa-pt/
├── app/
│   ├── page.tsx                    # Landing page (Server Component)
│   ├── layout.tsx                  # Layout raiz
│   ├── globals.css                 # Estilos globais
│   ├── dashboard/
│   │   └── page.tsx                # Área do cliente (Client Component)
│   ├── auth/
│   │   ├── login/page.tsx          # Login
│   │   └── register/page.tsx       # Cadastro
│   └── api/
│       ├── checkout/route.ts       # Cria preferência no Mercado Pago
│       └── webhooks/
│           └── mercadopago/        # Recebe notificações do MP
│               └── route.ts
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── sections/
│       ├── HeroSection.tsx
│       ├── StatsBar.tsx
│       ├── ProductsSection.tsx     # Grid de produtos + modal de checkout
│       ├── AboutSection.tsx
│       ├── HowItWorksSection.tsx
│       ├── TestimonialsSection.tsx
│       └── CtaSection.tsx
├── lib/
│   ├── supabase.ts                 # Clientes Supabase (browser + admin)
│   ├── mercadopago.ts              # Instância do SDK do MP
│   ├── utils.ts                    # Helpers (formatPrice, cn, etc.)
│   └── supabase-schema.sql         # Schema do banco de dados
├── types/
│   └── index.ts                    # Tipos TypeScript (Product, Purchase, etc.)
└── public/
    └── carlos-lessa.jpg            # ← Adicione a foto aqui
```

---

## Fluxo de compra

1. Cliente clica em **Comprar** em um produto
2. Preenche nome e e-mail no modal
3. `POST /api/checkout` cria uma `purchase` com status `pending` e gera preferência no MP
4. Cliente é redirecionado para o checkout do Mercado Pago
5. Após pagar, o MP envia um POST para `/api/webhooks/mercadopago`
6. O webhook atualiza o status da `purchase` para `approved`
7. Cliente acessa `/dashboard` e vê o produto disponível para download

---

## Deploy na Vercel

1. Conecte o repositório na [Vercel](https://vercel.com)
2. Adicione todas as variáveis de ambiente no painel da Vercel
3. Configure o webhook do Mercado Pago para apontar para `https://seudominio.com/api/webhooks/mercadopago`
4. Deploy automático a cada push na branch `main`
