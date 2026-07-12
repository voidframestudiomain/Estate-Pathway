import { siteConfig } from "./config";

/** "₹2.4 Cr", "₹85 L", "₹45,000/mo" style price formatting. */
export function formatPrice(price: number, isRent = false): string {
  const formatted = new Intl.NumberFormat(
    siteConfig.currency === "INR" ? "en-IN" : undefined,
    {
      style: "currency",
      currency: siteConfig.currency,
      maximumFractionDigits: 0,
    }
  ).format(price);
  return isRent ? `${formatted}/mo` : formatted;
}

export function formatArea(sqft: number): string {
  return `${new Intl.NumberFormat().format(sqft)} sq.ft`;
}
