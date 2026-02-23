"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword(form);
    if (error) {
      toast.error("Email ou senha incorretos.");
    } else {
      toast.success("Login realizado!");
      router.push("/dashboard");
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-brand-black flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <Link href="/" className="font-display text-3xl tracking-widest">
            CARLOS<span className="text-brand-accent">.</span>PT
          </Link>
          <p className="text-brand-muted text-sm mt-3">
            Acesse sua área do cliente
          </p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-xs uppercase tracking-widest text-brand-muted block mb-2">
              E-mail
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) =>
                setForm((f) => ({ ...f, email: e.target.value }))
              }
              className="w-full bg-brand-gray border border-white/10 text-white px-4 py-3 rounded text-sm focus:outline-none focus:border-brand-accent transition-colors"
              placeholder="seu@email.com"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-brand-muted block mb-2">
              Senha
            </label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) =>
                setForm((f) => ({ ...f, password: e.target.value }))
              }
              className="w-full bg-brand-gray border border-white/10 text-white px-4 py-3 rounded text-sm focus:outline-none focus:border-brand-accent transition-colors"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-accent text-brand-black font-bold uppercase tracking-widest py-3 text-sm hover:bg-[#d4ff3d] transition-colors disabled:opacity-50 mt-2"
          >
            {loading ? "Entrando..." : "Entrar →"}
          </button>
        </form>
        <p className="text-center text-brand-muted text-sm mt-6">
          Não tem conta?{" "}
          <Link
            href="/auth/register"
            className="text-brand-accent hover:underline"
          >
            Criar conta
          </Link>
        </p>
      </div>
    </main>
  );
}
