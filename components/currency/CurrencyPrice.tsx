"use client";

import {
  CurrencySwitcher,
  formatCurrencyAmount,
  useCurrency,
} from "./CurrencyProvider";

export function CurrencyPrice({
  aed,
  inr,
  usd,
  className = "",
  showSecondary = false,
}: {
  aed: number;
  inr: number;
  usd: number;
  className?: string;
  showSecondary?: boolean;
}) {
  const { currency } = useCurrency();
  const primary = formatCurrencyAmount({ aed, inr, usd }, currency);

  const secondary =
    currency === "AED"
      ? formatCurrencyAmount({ aed, inr, usd }, "INR")
      : formatCurrencyAmount({ aed, inr, usd }, "AED");

  return (
    <span className={className}>
      {primary}
      {showSecondary && (
        <span className="ml-2 text-sm font-medium text-[#0876D9]">
          ({secondary})
        </span>
      )}
    </span>
  );
}

export function PackageDetailPriceBar({
  aed,
  inr,
  usd,
}: {
  aed: number;
  inr: number;
  usd: number;
}) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="text-left sm:text-right">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#102B4E]/60">
          Starting Price (Per Person)
        </p>
        <p className="text-xl font-extrabold text-[#06458A]">
          <CurrencyPrice aed={aed} inr={inr} usd={usd} showSecondary />
        </p>
      </div>
      <CurrencySwitcher compact />
    </div>
  );
}
