import React from "react";
import { Link } from "react-router-dom";
import {
  FileText, Globe, BookOpen, CreditCard, Copyright,
  UserCheck, Scale, RefreshCw, Mail, Phone, MapPin,
  CheckCircle2, ArrowRight
} from "lucide-react";
import "./LegalPages.css";

const sections = [
  { id: "website", title: "Use of Website", icon: Globe },
  { id: "enrollment", title: "Course Enrollment", icon: BookOpen },
  { id: "payments", title: "Fees & Payments", icon: CreditCard },
  { id: "property", title: "Intellectual Property", icon: Copyright },
  { id: "responsibilities", title: "User Responsibilities", icon: UserCheck },
  { id: "liability", title: "Limitation of Liability", icon: Scale },
  { id: "changes", title: "Changes to Terms", icon: RefreshCw },
];

function TermsSection({ id, icon: Icon, title, children }) {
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

function TermsContactCard() {
  return (
    <div className="legal-contact-card">
      <div className="legal-contact-intro">
        <span className="legal-contact-icon"><Mail size={22} /></span>
        <div>
          <h2>Questions about our terms?</h2>
          <p>Get in touch with CertED Technologies.</p>
        </div>
      </div>

      <div className="legal-contact-details">
        <div><Mail size={17} /><span>support@certedtechnologies.com</span></div>
        <div><Phone size={17} /><span>+91 9009015026</span></div>
        <div>
          <MapPin size={17} />
          <span>House Number 1, Abhilasha Bhawan, Airport Road, Pinto Park, Gwalior-474005, Madhya Pradesh</span>
        </div>
      </div>
      <p className="legal-landmark">Landmark: Swami Vivekananda Academy Campus</p>
    </div>
  );
}

export default function Terms() {
  return (
    <main className="legal-page">
      <div className="legal-hero terms-hero">
        <div className="legal-hero-glow legal-glow-one" />
        <div className="legal-hero-glow legal-glow-two" />

        <div className="legal-hero-inner">
          <div className="legal-eyebrow">
            <FileText size={16} /> CLEAR TERMS. BETTER EXPERIENCE.
          </div>
          <h1>Terms & <span>Conditions</span></h1>
          <p>
            Please read these terms carefully to understand the guidelines
            for using CertED Technologies' website, services, and courses.
          </p>
          <div className="legal-hero-meta">
            <span><FileText size={15} /> Platform guidelines</span>
            <span><CheckCircle2 size={15} /> User responsibilities</span>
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
            <a href="#contact"><span>08</span> Contact Us</a>
          </nav>
          <div className="legal-sidebar-note">
            <FileText size={19} />
            <p>Please review these terms before using our services.</p>
          </div>
        </aside>

        <article className="legal-document">
          <div className="legal-intro-card">
            <div className="legal-intro-icon"><FileText size={27} /></div>
            <div>
              <span className="legal-kicker">WELCOME TO CERTED</span>
              <p>
                Welcome to <strong>Certed Technologies Pvt. Ltd.</strong>.
                By accessing and using our website, services, and courses,
                you agree to the following terms and conditions.
              </p>
            </div>
          </div>

          <TermsSection id="website" icon={Globe} title="Use of Website">
            <ul className="legal-check-list">
              <li><CheckCircle2 /> You agree to use this website only for lawful purposes.</li>
              <li><CheckCircle2 /> You must not misuse, hack, or attempt unauthorized access.</li>
              <li><CheckCircle2 /> Content is for educational and informational purposes only.</li>
            </ul>
          </TermsSection>

          <TermsSection id="enrollment" icon={BookOpen} title="Course Enrollment">
            <ul className="legal-bullet-list">
              <li>Enrollment is confirmed only after successful payment.</li>
              <li>You must provide accurate details during registration.</li>
              <li>We reserve the right to modify or cancel courses.</li>
            </ul>
          </TermsSection>

          <TermsSection id="payments" icon={CreditCard} title="Fees & Payments">
            <ul className="legal-bullet-list">
              <li>All course fees must be paid in advance.</li>
              <li>Fees once paid are non-refundable (unless stated).</li>
              <li>Any disputes will be handled as per company policy.</li>
            </ul>
          </TermsSection>

          <TermsSection id="property" icon={Copyright} title="Intellectual Property">
            <p>
              All materials, videos, content, and branding belong to
              Certed Technologies Pvt. Ltd. You may not copy, distribute,
              or reuse without permission.
            </p>
          </TermsSection>

          <TermsSection id="responsibilities" icon={UserCheck} title="User Responsibilities">
            <ul className="legal-bullet-list">
              <li>You are responsible for your account security.</li>
              <li>Do not share login credentials.</li>
              <li>Violation may result in account suspension.</li>
            </ul>
          </TermsSection>

          <TermsSection id="liability" icon={Scale} title="Limitation of Liability">
            <p>
              We are not responsible for any direct or indirect damages
              resulting from the use of our services.
            </p>
          </TermsSection>

          <TermsSection id="changes" icon={RefreshCw} title="Changes to Terms">
            <p>
              We may update these terms at any time. Continued use of the
              website means acceptance of updated terms.
            </p>
          </TermsSection>

          <div id="contact">
            <TermsContactCard />
          </div>

          <div className="legal-bottom-nav">
            <span>Also read</span>
            <Link to="/privacy-policy">Privacy Policy <ArrowRight size={16} /></Link>
          </div>
        </article>
      </div>
    </main>
  );
}