import type { Property } from "@/data/properties";

const grouped = new Intl.NumberFormat("en-US");

function trim(value: number): string {
  return value
    .toFixed(2)
    .replace(/\.?0+$/, "");
}

/** Rs. 4.25 Crore / Rs. 85 Lakh / Rs. 150,000/month */
export function formatPrice(property: Pick<Property, "price" | "transaction">): string {
  const { price, transaction } = property;
  if (transaction === "rent") return `Rs. ${grouped.format(price)}/month`;
  if (price >= 10_000_000) return `Rs. ${trim(price / 10_000_000)} Crore`;
  if (price >= 100_000) return `Rs. ${trim(price / 100_000)} Lakh`;
  return `Rs. ${grouped.format(price)}`;
}

export function formatExactPrice(price: number): string {
  return `Rs. ${grouped.format(price)}`;
}

/** 1 Kanal · 5,445 sq ft */
export function formatArea(property: Pick<Property, "area">): string {
  const { value, unit, sqft } = property.area;
  if (unit === "Sq Ft") return `${grouped.format(sqft)} sq ft`;
  return `${value} ${unit} · ${grouped.format(sqft)} sq ft`;
}

export function formatAreaShort(property: Pick<Property, "area">): string {
  const { value, unit, sqft } = property.area;
  if (unit === "Sq Ft") return `${grouped.format(sqft)} sq ft`;
  return `${value} ${unit}`;
}
