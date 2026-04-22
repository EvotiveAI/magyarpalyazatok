export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "MagyarPályázatok",
  domain: "magyarpalyazatok.hu",
  url: "https://magyarpalyazatok.hu",
  tagline: "Pályázatok magyarul. Végre érthetően.",
  description:
    "A MagyarPályázatok.hu segít a vállalkozóknak közérthetően megérteni a releváns pályázati lehetőségeket — időben, magyarul, zsargon nélkül.",
  locale: "hu-HU",
  email: "hello@magyarpalyazatok.hu",
  social: {
    linkedin: "https://www.linkedin.com/",
    facebook: "https://www.facebook.com/",
  },
} as const;

export const primaryNav: NavItem[] = [
  { label: "Miért", href: "/miert" },
  { label: "Hogyan működik", href: "/hogyan-mukodik" },
  { label: "Funkciók", href: "/funkciok" },
  { label: "Cikkek", href: "/cikkek" },
  { label: "GYIK", href: "/gyik" },
];

export const secondaryNav: NavItem[] = [
  { label: "Adatvédelem", href: "/adatvedelem" },
  { label: "Kapcsolat", href: "/kapcsolat" },
];

export const footerNav = {
  product: [
    { label: "Miért építjük", href: "/miert" },
    { label: "Hogyan működik", href: "/hogyan-mukodik" },
    { label: "Funkciók", href: "/funkciok" },
    { label: "Várólista", href: "/varolista" },
  ],
  resources: [
    { label: "Cikkek", href: "/cikkek" },
    { label: "GYIK", href: "/gyik" },
    { label: "Bizalom és adatvédelem", href: "/adatvedelem" },
  ],
  company: [
    { label: "Kapcsolat", href: "/kapcsolat" },
  ],
} as const;
