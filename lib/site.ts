export const site = {
  name: "Amit Garga",
  phoneDisplay: "+91 70222 71111",
  phoneTel: "+917022271111",
  whatsapp: "https://wa.me/917022271111",
  linkedin: "https://in.linkedin.com/in/amitgarga",
  sviva: "https://sviva.in",
  role: "Head of Operations, Bharati Defence And Infrastructure Limited",
} as const;

export const nav = [
  { href: "/ai", label: "AI, RPA & Technology" },
  { href: "/experience", label: "33 Years" },
  { href: "/career", label: "Career" },
  { href: "/contact", label: "Contact" },
] as const;

export function whatsappLink(message: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
