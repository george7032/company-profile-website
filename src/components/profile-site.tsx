import { useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Facebook, Instagram, Linkedin, Menu, Music2, X, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { coverPage, pageForPath, profilePages, type ProfilePage } from "@/lib/profile-site-data";
import { profileAssets } from "@/lib/profile-assets";

const primaryLinks = [
  { label: "Contents", to: "/contents" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Systems", to: "/systems" },
  { label: "Contact", to: "/contact" },
] as const;

const footerSocialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/zebnextechsolutions", icon: Linkedin },
  { label: "Facebook", href: "https://www.facebook.com/zebnextechsolutions", icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/zebnextechsolutions/", icon: Instagram },
  { label: "TikTok", href: "https://www.tiktok.com/@zebnextechsolutions", icon: Music2 },
] as const;

export function ProfileFrame({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const page = pageForPath(location.pathname);
  const currentIndex = profilePages.findIndex((item) => item.path === location.pathname);
  const previousPage = currentIndex > 0 ? profilePages[currentIndex - 1] : undefined;
  const nextPage = currentIndex >= 0 ? profilePages[currentIndex + 1] : undefined;
  const cover = page.number === coverPage.number;

  return (
    <div className={cover ? "profile-frame profile-frame-cover" : "profile-frame"}>
      <header className="site-header">
        <div className="site-header-inner">
          <Link to="/" className="brand-lockup" aria-label="Zebnex Tech Solutions home">
            <img className="brand-mark" src={profileAssets.logo.url} alt="" />
            <span className="brand-copy">
              <span className="brand-name">Zebnex Tech Solutions</span>
              <span className="brand-caption">Management systems · Websites · AI agents</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {primaryLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={location.pathname === item.to ? "nav-link nav-link-active" : "nav-link"}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Button
            className="mobile-menu-button"
            variant="ghost"
            size="icon"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
        {menuOpen ? (
          <nav className="mobile-nav" aria-label="Main navigation">
            {primaryLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            ))}
          </nav>
        ) : null}
        <div className="header-rule">
          <span className="header-section-label">{page.section}</span>
        </div>
      </header>

      <div className="profile-page-content">{children}</div>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-brand-lockup" aria-label="Zebnex Tech Solutions home">
              <img src={profileAssets.logo.url} alt="" />
              <span>
                <strong>Zebnex Tech Solutions</strong>
                <small>Management systems · Websites · AI agents</small>
              </span>
            </Link>
            <p>Dependable technology for businesses and institutions, wherever they operate.</p>
          </div>

          <div className="footer-contact">
            <p className="footer-heading">Contact</p>
            <a href="tel:+254115339092">+254 115 339 092</a>
            <a href="mailto:info@zebnextechsolutions.co.ke">info@zebnextechsolutions.co.ke</a>
            <a href="https://www.zebnextechsolutions.co.ke" target="_blank" rel="noreferrer">zebnextechsolutions.co.ke</a>
          </div>

          <div className="footer-social">
            <p className="footer-heading">Follow Zebnex</p>
            <div className="footer-social-links">
              {footerSocialLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="footer-social-link">
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <span>© Zebnex Tech Solutions</span>
            <span className="footer-location">Nairobi, Kenya</span>
          </div>
          <div className="footer-page-nav" aria-label="Profile page navigation">
            {previousPage ? <PageArrow page={previousPage} direction="previous" /> : <span />}
            <span className="footer-page-count">{String(page.number).padStart(2, "0")} / 16</span>
            {nextPage ? <PageArrow page={nextPage} direction="next" /> : <span />}
          </div>
        </div>
      </footer>
      <Button asChild size="icon" className="whatsapp-float">
        <a href="https://wa.me/254115339092" target="_blank" rel="noreferrer" aria-label="Chat with Zebnex on WhatsApp" title="Chat with Zebnex on WhatsApp">
          <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
            <path d="M16 3.5a12.25 12.25 0 0 0-10.5 18.57L4 28l6.1-1.6A12.25 12.25 0 1 0 16 3.5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            <path d="M12.1 10.2c-.3-.7-.6-.7-.9-.7h-.8c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.5 1.5 3.7c.2.2 2.5 4 6.2 5.4 3.1 1.2 3.7 1 4.4.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.3-.3-.7-.5l-2.5-1.2c-.3-.1-.6-.2-.8.2-.2.4-1 1.2-1.2 1.5-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.3-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.2-.4.4-.6.1-.3 0-.5 0-.7l-1.1-2.5Z" fill="currentColor" />
          </svg>
        </a>
      </Button>
      <div className="page-progress" aria-hidden="true" />
    </div>
  );
}

function PageArrow({ page, direction }: { page: ProfilePage; direction: "previous" | "next" }) {
  const Icon = direction === "previous" ? ArrowLeft : ArrowRight;

  return (
    <Button asChild variant="ghost" size="icon" className="page-arrow">
      <Link
        to={page.path}
        title={`${direction === "previous" ? "Previous" : "Next"}: ${page.title}`}
        aria-label={`${direction === "previous" ? "Previous" : "Next"} page: ${page.title}`}
      >
        <Icon aria-hidden="true" />
      </Link>
    </Button>
  );
}

export function PageIntro({
  number,
  eyebrow,
  title,
  lead,
}: {
  number: number;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
}) {
  return (
    <div className="page-intro">
      <span className="page-watermark" aria-hidden="true">
        {String(number).padStart(2, "0")}
      </span>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title">{title}</h1>
      {lead ? <div className="page-lead">{lead}</div> : null}
    </div>
  );
}

export function FeatureTile({
  icon: Icon,
  title,
  children,
  className = "",
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <article className={`feature-tile ${className}`}>
      <Icon className="feature-icon" aria-hidden="true" />
      <h2>{title}</h2>
      <div className="feature-description">{children}</div>
    </article>
  );
}

export function NumberedStep({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="numbered-step">
      <span className="step-number">{number}</span>
      <div>
        <h2>{title}</h2>
        <p>{children}</p>
      </div>
    </article>
  );
}

export function ContactItem({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="contact-item">
      <span className="contact-icon-wrap">
        <Icon className="contact-icon" aria-hidden="true" />
      </span>
      <div>
        <p className="detail-label">{label}</p>
        <div className="contact-value">{children}</div>
      </div>
    </div>
  );
}

export function ProjectImage({ src, alt, label }: { src: string; alt: string; label: string }) {
  return (
    <figure className="project-image-wrap">
      <img src={src} alt={alt} className="project-image" loading="lazy" />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

export function NetworkDiagram() {
  return (
    <div className="network-diagram" aria-hidden="true">
      <svg viewBox="0 0 640 640" role="presentation">
        <circle className="diagram-ring diagram-ring-large" cx="320" cy="320" r="300" />
        <circle className="diagram-ring diagram-ring-mid" cx="320" cy="320" r="222" />
        <circle className="diagram-ring diagram-ring-dashed" cx="320" cy="320" r="154" />
        <path className="diagram-line" d="M105 144 228 82 320 32 433 140 530 255 494 427 385 544 226 508 102 391 105 144Z" />
        <path className="diagram-line diagram-line-strong" d="M320 168 472 320 320 472 168 320Z" />
        <path className="diagram-line" d="M105 144 320 320 530 255 385 544 228 82 226 508 494 427 102 391 433 140 320 32" />
        <circle className="diagram-node diagram-node-solid" cx="105" cy="144" r="8" />
        <circle className="diagram-node" cx="228" cy="82" r="7" />
        <circle className="diagram-node" cx="320" cy="32" r="7" />
        <circle className="diagram-node diagram-node-solid" cx="433" cy="140" r="8" />
        <circle className="diagram-node" cx="530" cy="255" r="7" />
        <circle className="diagram-node diagram-node-solid" cx="494" cy="427" r="8" />
        <circle className="diagram-node" cx="385" cy="544" r="7" />
        <circle className="diagram-node diagram-node-solid" cx="226" cy="508" r="8" />
        <circle className="diagram-node" cx="102" cy="391" r="7" />
        <circle className="diagram-center" cx="320" cy="320" r="11" />
      </svg>
    </div>
  );
}