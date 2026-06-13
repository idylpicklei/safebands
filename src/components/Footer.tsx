import { Facebook, Instagram, Shield, Twitter, Youtube } from "lucide-react";

const footerLinks = {
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Support", href: "#" },
  ],
  product: [
    { label: "Features", href: "#features" },
    { label: "Geo-Fencing", href: "#geo-fencing" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
};

const socialLinks = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-brand-100 bg-brand-900 text-brand-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700">
                <Shield className="h-5 w-5 text-white" aria-hidden="true" />
              </span>
              <span className="text-xl font-bold text-white">SafeBand</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-200">Keeping families connected and children safe with smart, kid-friendly GPS wearables parents can trust.</p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-800 text-brand-200 transition hover:bg-brand-700 hover:text-white" aria-label={social.label}>
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Product</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}><a href={link.href} className="text-sm text-brand-200 transition hover:text-white">{link.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Legal and Support</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}><a href={link.href} className="text-sm text-brand-200 transition hover:text-white">{link.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-brand-800 pt-8 text-center text-sm text-brand-300">
          <p>&copy; {new Date().getFullYear()} SafeBand. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}