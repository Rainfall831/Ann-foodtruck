export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

/** Format a menu item as "$14 / $18" when size tiers exist. */
export function formatMenuPrice(item: {
  price: number;
  sizes?: { label: string; price: number }[];
}): string {
  if (item.sizes && item.sizes.length > 1) {
    return item.sizes.map((s) => formatPrice(s.price)).join(" / ");
  }
  if (item.sizes?.length === 1) {
    return formatPrice(item.sizes[0].price);
  }
  return formatPrice(item.price);
}

/** Format catering tray as "$70 / $140" (half / full). */
export function formatTrayPrice(halfTray: number, fullTray: number): string {
  return `${formatPrice(halfTray)} / ${formatPrice(fullTray)}`;
}

export function formatDateLong(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
