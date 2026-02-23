import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Combina classes Tailwind sem conflito */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formata centavos → "R$ 47,00" */
export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(cents / 100);
}

/** Retorna label legível do tipo de produto */
export function productTypeLabel(type: string): string {
  const map: Record<string, string> = {
    ebook: "E-book",
    plan: "Plano de treino",
    combo: "Combo",
  };
  return map[type] ?? type;
}
