export const CURRENCIES = {
  USD: { symbol: "$", name: "US Dollar", flag: "🇺🇸" },
  EUR: { symbol: "€", name: "Euro", flag: "🇪🇺" },
  GBP: { symbol: "£", name: "British Pound", flag: "🇬🇧" },
  JPY: { symbol: "¥", name: "Japanese Yen", flag: "🇯🇵" },
  CAD: { symbol: "C$", name: "Canadian Dollar", flag: "🇨🇦" },
  AUD: { symbol: "A$", name: "Australian Dollar", flag: "🇦🇺" },
  CHF: { symbol: "CHF", name: "Swiss Franc", flag: "🇨🇭" },
  NGN: { symbol: "₦", name: "Nigerian Naira", flag: "🇳🇬" },
  IDR: { symbol: "", name: "Indonesian Rupiah", flag: "🇮🇩" },
  VND: { symbol: "₫", name: "Vietnamese Dong", flag: "🇻🇳" },
} as const;

export type CurrencyCode = keyof typeof CURRENCIES;

// Mock exchange rates (relative to USD)
const RATES: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.5,
  CAD: 1.36,
  AUD: 1.53,
  CHF: 0.88,
  NGN: 1550,
  IDR: 16780,
  VND: 25455,
};

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const { symbol } = CURRENCIES[currency];
  const decimals = ["JPY", "IDR", "VND"].includes(currency) ? 0 : 2;
  const formatted = Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${amount < 0 ? "-" : ""}${symbol}${formatted}`;
}

export function convertCurrency(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode
): number {
  if (from === to) return amount;
  const usdAmount = amount / RATES[from];
  return usdAmount * RATES[to];
}

export function getExchangeRate(from: CurrencyCode, to: CurrencyCode): number {
  return RATES[to] / RATES[from];
}
