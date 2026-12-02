import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactInquiryForm } from "@/components/contact-inquiry-form";
import { ContactItem, PageIntro } from "@/components/profile-site";
import { profilePageHead } from "@/lib/profile-metadata";

const socialProfiles = [
  { name: "Instagram", href: "https://www.instagram.com/zebnextechsolutions/" },
  { name: "Facebook", href: "https://www.facebook.com/zebnextechsolutions" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/zebnextechsolutions" },
  { name: "X", href: "https://x.com/zebnextechsolutions" },
  { name: "TikTok", href: "https://www.tiktok.com/@zebnextechsolutions" },
];

export const Route = createFileRoute("/contact")({
  head: () => profilePageHead("Contact", "Contact Zebnex Tech Solutions in Nairobi about your organization’s systems and website."),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="content-page contact-page">
      <PageIntro number={16} eyebrow="CONTACT" title="Let’s talk about your organization." lead="Tell us how your organization runs today, and where you’d like it to be." />
      <div className="contact-layout">
        <div className="contact-details-list">
          <ContactItem icon={Phone} label="Phone / WhatsApp"><a href="tel:+254115339092">+254 115 339 092</a></ContactItem>
          <ContactItem icon={Mail} label="Email"><a href="mailto:info@zebnextechsolutions.co.ke">info@zebnextechsolutions.co.ke</a></ContactItem>
          <ContactItem icon={Globe} label="Website"><a href="https://www.zebnextechsolutions.co.ke">www.zebnextechsolutions.co.ke</a></ContactItem>
          <ContactItem icon={MapPin} label="Location">Benedicta, Utawala (Pioneer Trading Centre – P19), Nairobi</ContactItem>
        </div>
        <aside className="contact-card">
          <p className="eyebrow">Start a conversation</p>
          <h2>Let’s build something dependable.</h2>
          <p>Reach out to Ian Kariuki and tell us about the work you want your website or system to make easier.</p>
          <Button asChild size="lg">
            <a href="https://wa.me/254115339092">
              Message on WhatsApp <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </aside>
      </div>
      <section className="contact-form-section" aria-labelledby="contact-form-title">
        <div className="contact-form-intro">
          <p className="eyebrow">Send us a message</p>
          <h2 id="contact-form-title">Tell us what you need.</h2>
          <p>Share a few details so the team can understand your organization and the work you want to improve.</p>
        </div>
        <ContactInquiryForm />
      </section>
      <section className="detail-block contact-guide" aria-labelledby="contact-guide-title">
        <div className="detail-block-heading">
          <p className="eyebrow">A useful first conversation</p>
          <div>
            <h2 id="contact-guide-title">Start with the work you want to improve.</h2>
            <p>A little context helps us understand your organization and the kind of support you are looking for.</p>
          </div>
        </div>
        <div className="detail-items-grid">
          <article className="detail-item">
            <span className="detail-index">01</span>
            <h3>Your organization</h3>
            <p>Share what your team does and the people or customers it serves.</p>
          </article>
          <article className="detail-item">
            <span className="detail-index">02</span>
            <h3>The current process</h3>
            <p>Describe the task, records or hand-offs you would like to make easier.</p>
          </article>
          <article className="detail-item">
            <span className="detail-index">03</span>
            <h3>The kind of help you need</h3>
            <p>Let us know whether you are exploring a website, management system, data reporting or another technology need.</p>
          </article>
        </div>
      </section>
      <div className="social-row">
        <div><p className="eyebrow">Follow Zebnex</p><p className="social-handle">@zebnextechsolutions</p></div>
        <div className="social-links">
          {socialProfiles.map((social) => (
            <a key={social.name} href={social.href} target="_blank" rel="noreferrer">
              {social.name}<ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}