export type NavItem = { label: string; href: string };
export type PageSummary = { slug: string; title: string };
export type FooterLink = { label: string; href: string };
export type ContactRow = { type: "location" | "phone" | "mail"; value: string };
export type FooterMetaLink = { label: string; href: string; icon?: string };
export type FooterLinkColumn = { title: string; links: FooterLink[] };
export type FooterContactColumn = { title: string; contact: ContactRow[] };
export type FooterColumn = FooterLinkColumn | FooterContactColumn;
