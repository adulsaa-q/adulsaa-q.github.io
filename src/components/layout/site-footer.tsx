import Link from "next/link";

import { ObfuscatedEmail } from "@/components/contact/obfuscated-email";
import { contact } from "@/content/contact";
import { primaryNavigation, secondaryNavigation } from "@/content/navigation";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__row">
        <Link href="/" className="site-footer__mark" aria-label="Adul Sa-a / Q, home">
          Adul Sa-a / Q
        </Link>

        <nav className="site-footer__links" aria-label="Footer navigation">
          {primaryNavigation.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          {secondaryNavigation.map((item) => (
            <Link href={item.href} key={item.href} className="site-footer__secondary-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-footer__links">
          <a href={contact.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <ObfuscatedEmail />
          <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>

      <div className="site-footer__base">
        <p>© {new Date().getFullYear()} Q / Adul Sa-a — Data, BI &amp; Automation</p>
        <p lang="en">Static build. Cookieless Cloudflare Web Analytics on the canonical host.</p>
      </div>
    </footer>
  );
}
