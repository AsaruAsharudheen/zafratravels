"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type CurrencyCode = "AED" | "INR" | "USD";

interface CurrencyContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: "AED",
  setCurrency: () => {},
});

const STORAGE_KEY = "zafrah_preferred_currency";

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("AED");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
      if (saved === "AED" || saved === "INR" || saved === "USD") {
        setCurrencyState(saved);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      // Ignore storage restrictions
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

export function formatCurrencyAmount(
  prices: { aed: number; inr: number; usd: number },
  currency: CurrencyCode
): string {
  if (currency === "INR") {
    return `₹${new Intl.NumberFormat("en-IN").format(prices.inr)}`;
  }
  if (currency === "USD") {
    return `$${new Intl.NumberFormat("en-US").format(prices.usd)}`;
  }
  return `AED ${new Intl.NumberFormat("en-US").format(prices.aed)}`;
}

export function CurrencySwitcher({
  dark = false,
  compact = false,
}: {
  dark?: boolean;
  compact?: boolean;
}) {
  const { currency, setCurrency } = useCurrency();
  const options: Array<{ code: CurrencyCode; label: string }> = [
    { code: "AED", label: "AED" },
    { code: "INR", label: "₹ INR" },
    { code: "USD", label: "$ USD" },
  ];

  return (
    <div
      role="group"
      aria-label="Select display currency"
      className={`inline-flex items-center rounded-full p-1 ${
        dark
          ? "border border-white/25 bg-white/10 backdrop-blur-md"
          : "border border-[#0876D9]/20 bg-[#F5F9FD]"
      }`}
    >
      {options.map((opt) => {
        const active = currency === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setCurrency(opt.code)}
            aria-pressed={active}
            className={`rounded-full font-semibold transition-all ${
              compact ? "px-2.5 py-1 text-[11px]" : "px-3.5 py-1.5 text-xs"
            } ${
              active
                ? dark
                  ? "bg-[#20B9E8] text-[#06458A] shadow-sm"
                  : "bg-[#06458A] text-white shadow-sm"
                : dark
                ? "text-white/85 hover:text-white"
                : "text-[#102B4E]/75 hover:text-[#06458A]"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
