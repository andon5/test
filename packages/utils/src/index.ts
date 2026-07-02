import type { Money } from "@airwash/types";

export function formatMoney(value: Money) {
  return new Intl.NumberFormat("uk-UA", {
    currency: value.currency,
    style: "currency"
  }).format(value.amount);
}

