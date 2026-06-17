export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatWhatsAppMessage(message: string): string {
  return encodeURIComponent(message);
}
