import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck, UserRound, Database, Cookie, ExternalLink,
  LockKeyhole, RefreshCw, GraduationCap, Mail, Phone, MapPin,
  CheckCircle2, ArrowRight
} from "lucide-react";
import "./LegalPages.css";

const sections = [
  { id: "information", title: "Information We Collect", icon: Database },
  { id: "usage", title: "How We Use Your Information", icon: UserRound },
  { id: "cookies", title: "Use of Cookies", icon: Cookie },
  { id: "third-party", title: "Third-Party Links", icon: ExternalLink },
  { id: "control", title: "Controlling Your Information", icon: CheckCircle2 },
  { id: "security", title: "Data Security", icon: LockKeyhole },
  { id: "updates", title: "Policy Updates", icon: RefreshCw },
  { id: "branding", title: "University Logos & Branding", icon: GraduationCap },
];

function LegalSection({ id, icon: Icon, title, children }) {
  return (
    <section className="legal-section" id={id}>
      <div className="legal-section-heading">
        <span className="legal-section-icon"><Icon size={21} /></span>
        <h2>{title}</h2>
      </div>
      <div className="legal-section-content">{children}</div>
    </section>
  );
}

function ContactCard() {
  return (
    <div className="legal-contact-card">
      <div className="legal-contact-intro">
        <span className="legal-contact-icon"><Mail size={22} /></span>
        <div>
          <h2>Need help or have a question?</h2>
          <p>We're here to help. Contact the CertED team.</p>
        </div>
      </div>

      <div className="legal-contact-details">
        <div><Mail size={17} /><span>support@certedtechnologies.com</span></div>
        <div><Phone size={17} /><span>+91-9009015026</span></div>
        <div>
          <MapPin size={17} />
          <span>House Number 1, Abhilasha Bhawan, Airport Road, Pinto Park, Gwalior-474005, Madhya Pradesh</span>
        </div>
      </div>
      <p className="legal-landmark">Landmark: Swami Vivekananda Academy Campus</p>
    </div>
  );
}

export default function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <div className="legal-hero">
        <div className="legal-hero-glow legal-glow-one" />
        <div className="legal-hero-glow legal-glow-two" />

        <div className="legal-hero-inner">
          <div className="legal-eyebrow">
            <ShieldCheck size={16} /> YOUR PRIVACY MATTERS
          </div>
          <h1>Privacy <span>Policy</span></h1>
          <p>
            Your trust matters to us. Learn how CertED Technologies
            collects, uses, and protects your personal information.
          </p>
          <div className="legal-hero-meta">
            <span><LockKeyhole size={15} /> Data protection</span>
            <span><ShieldCheck size={15} /> Your information, respected</span>
          </div>
        </div>
      </div>

      <div className="legal-layout">
        <aside className="legal-sidebar">
          <h3>ON THIS PAGE</h3>
          <nav>
            {sections.map((item, index) => (
              <a href={`#${item.id}`} key={item.id}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.title}
              </a>
            ))}
            <a href="#contact">
              <span>09</span> Contact Us
            </a>
          </nav>
          <div className="legal-sidebar-note">
            <ShieldCheck size={19} />
            <p>We are committed to handling your information responsibly.</p>
          </div>
        </aside>

        <article className="legal-document">
          <div className="legal-intro-card">
            <div className="legal-intro-icon"><ShieldCheck size={27} /></div>
            <div>
              <span className="legal-kicker">OUR COMMITMENT</span>
              <p>
                At <strong>Certed Technologies Pvt. Ltd.</strong>, we are
                committed to protecting your privacy and ensuring the
                confidentiality and accuracy of your personal information.
              </p>
            </div>
          </div>

          <LegalSection id="information" icon={Database} title="Information We Collect">
            <p>We may collect the following types of information:</p>
            <div className="legal-info-grid">
              <div><strong>Contact Information</strong><p>Name, email address, phone number, postal address.</p></div>
              <div><strong>Demographic Information</strong><p>Location, interests, preferences.</p></div>
              <div><strong>Professional Details</strong><p>Educational background, job title.</p></div>
              <div><strong>Usage Data</strong><p>Cookies and website usage information.</p></div>
            </div>
            <p className="legal-subheading">We collect this information when you:</p>
            <ul className="legal-check-list">
              <li><CheckCircle2 /> Register for courses or newsletters</li>
              <li><CheckCircle2 /> Submit forms on our website</li>
              <li><CheckCircle2 /> Contact us for support</li>
              <li><CheckCircle2 /> Use our online services</li>
            </ul>
          </LegalSection>

          <LegalSection id="usage" icon={UserRound} title="How We Use Your Information">
            <ul className="legal-bullet-list">
              <li>To process course registrations and deliver services</li>
              <li>To communicate and respond to your requests</li>
              <li>To improve our website and user experience</li>
              <li>To send updates and promotional offers (if opted in)</li>
            </ul>
            <div className="legal-highlight">
              <ShieldCheck size={21} />
              <strong>We do not sell or lease your personal information.</strong>
            </div>
          </LegalSection>

          <LegalSection id="cookies" icon={Cookie} title="Use of Cookies">
            <p>
              Cookies help us understand user behavior, personalize experience,
              and improve website performance. You can disable cookies in your
              browser settings.
            </p>
          </LegalSection>

          <LegalSection id="third-party" icon={ExternalLink} title="Third-Party Links">
            <p>
              Our website may contain links to other websites. We are not
              responsible for their privacy practices.
            </p>
          </LegalSection>

          <LegalSection id="control" icon={CheckCircle2} title="Controlling Your Information">
            <ul className="legal-bullet-list">
              <li>You can restrict sharing personal data</li>
              <li>You can opt out of marketing anytime</li>
            </ul>
          </LegalSection>

          <LegalSection id="security" icon={LockKeyhole} title="Data Security">
            <p>
              We use appropriate security measures to protect your data.
              However, no internet transmission is 100% secure.
            </p>
          </LegalSection>

          <LegalSection id="updates" icon={RefreshCw} title="Policy Updates">
            <p>
              This policy may be updated periodically. Continued use of our
              website means acceptance of changes.
            </p>
          </LegalSection>

          <LegalSection id="branding" icon={GraduationCap} title="University Logos & Branding Disclaimer">
            <p>
              The university names and logos displayed on this website are
              used for branding, identification, and informational purposes
              only. All trademarks, logos, and brand names are the property
              of their respective owners. Their use does not imply ownership,
              endorsement, or exclusive partnership unless explicitly stated.
            </p>
          </LegalSection>

          <div id="contact">
            <ContactCard />
          </div>

          <div className="legal-bottom-nav">
            <span>Also read</span>
            <Link to="/terms">Terms & Conditions <ArrowRight size={16} /></Link>
          </div>
        </article>
      </div>
    </main>
  );
}