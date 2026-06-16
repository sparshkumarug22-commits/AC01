import Link from "next/link";

const footerLinks = {
  Work: [
    { href: "/portfolio", label: "Portfolio" },
    { href: "/portfolio?cat=brand", label: "Brand Films" },
    { href: "/portfolio?cat=music", label: "Music Videos" },
    { href: "/portfolio?cat=social", label: "Social Reels" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/pricing", label: "Pricing" },
    { href: "/contact", label: "Contact" },
  ],
  Account: [
    { href: "/auth/login", label: "Sign In" },
    { href: "/auth/signup", label: "Sign Up" },
    { href: "/dashboard", label: "Dashboard" },
  ],
};

const socials = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://youtube.com", label: "YouTube" },
  { href: "https://linkedin.com", label: "LinkedIn" },
  { href: "https://twitter.com", label: "X / Twitter" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.05] bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-xs font-black text-white">
                LP
              </div>
              <span className="text-sm font-semibold">Lovekush Productions</span>
            </Link>
            <p className="text-[13px] text-white/40 leading-relaxed max-w-xs">
              Cinematic video editing studio crafting content that moves
              audiences and converts viewers into customers.
            </p>
            <div className="flex gap-5 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[12px] text-white/30 hover:text-white/70 transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-white/30 mb-5">
                {section}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.05] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-white/30">
            © {new Date().getFullYear()} Lovekush Productions. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-[12px] text-white/30 hover:text-white/60 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[12px] text-white/30 hover:text-white/60 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
