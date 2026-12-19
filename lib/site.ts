export const site = {
  name: "Amit Garga",
  url: "https://amitrgarga.in",
  phoneDisplay: "+91 70222 71111",
  phoneTel: "+917022271111",
  whatsapp: "https://wa.me/917022271111",
  linkedin: "https://in.linkedin.com/in/amitgarga",
  instagram: "https://www.instagram.com/amit.garga/",
  facebook: "https://www.facebook.com/amit.garga/",
  role: "Head of Operations, Bharati Defence And Infrastructure Limited",
  locale: "en_IN",
} as const;

export const nav = [
  { href: "/ai", label: "AI, RPA & Technology" },
  { href: "/experience", label: "33 Years" },
  { href: "/career", label: "Career" },
  { href: "/contact", label: "Contact" },
] as const;

export const socialProfiles = [
  { href: site.linkedin, label: "LinkedIn", note: "Professional" },
  { href: site.instagram, label: "Instagram", note: "Personal" },
  { href: site.facebook, label: "Facebook", note: "Personal" },
] as const;

export function whatsappLink(message: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = "/") {
  if (path === "/") return `${site.url}/`;
  const trimmed = path.endsWith("/") ? path : `${path}/`;
  return `${site.url}${trimmed.startsWith("/") ? trimmed : `/${trimmed}`}`;
}
