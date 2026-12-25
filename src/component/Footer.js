import React from "react";
import { useNavigate } from "react-router-dom";
import certedLogo from "../asset/Work_Do.png";
import {
    GraduationCap,
    Handshake,
    ArrowRight,
    ArrowUpRight,
    Mail,
    Phone,
    MapPin,
    Sparkles,
} from "lucide-react";

const columns = [
    {
        title: "Explore",
        links: [
            { label: "Find Jobs", path: "/jobs" },
           
            { label: "Join as Trainer", path: "/trainer-register" },
        ],
    },
    {
        title: "Partners",
        links: [
            { label: "Hire Trainers", path: "/partner-register" },
            { label: "Become a Partner", path: "/partner-register" },
            { label: "Partner Network", path: "/partner-network" },
        ],
    },
    {
        title: "Platform",
        links: [
            { label: "About CertED", path: "/about" },
            { label: "Contact Us", path: "/contact" },
            { label: "Privacy Policy", path: "/privacy-policy" },
        ],
    },
    {
        title: "Opportunities",
        links: [
            { label: "Training Jobs", path: "/jobs" },
            { label: "Trainer Network", path: "/trainer-register" },
            
        ],
    },
];

const socials = [
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/certed-technologies/",
        size: 17,
        fill: true,
        d: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.44-2.14 2.94v5.67H9.34V8.98h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.38 4.27 5.47v6.29zM5.32 7.42a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM3.54 8.98h3.56v11.47H3.54V8.98z",
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/certedtechnologies/",
        size: 18,
        stroke: true,
    },
    {
        label: "X",
        href: "https://x.com/certedtech",
        size: 17,
        fill: true,
        d: "M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.89-6.39L6.48 22H3.36l7.24-8.28L3 2h6.4l4.42 5.84L18.9 2zm-1.1 17.87h1.73L8.48 4.02H6.62L17.8 19.87z",
    },
    {
        label: "YouTube",
        href: "https://www.youtube.com/@certed_tech",
        size: 19,
        fill: true,
        d: "M23.5 6.2a3.01 3.01 0 0 0-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.57A3.01 3.01 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3.01 3.01 0 0 0 2.12 2.13C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.57a3.01 3.01 0 0 0 2.12-2.13A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8zM9.6 15.5v-7l6.2 3.5-6.2 3.5z",
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/certedtechnologies",
        size: 18,
        fill: true,
        d: "M14 8h3V4.5c-.52-.07-2.3-.22-4.25-.22-4.2 0-7.08 2.57-7.08 7.3V15H2v4h3.67v5h4.5v-5h3.73l.6-4h-4.33v-3.1c0-1.16.31-1.9 1.83-1.9z",
    },
];

export default function Footer() {
    const navigate = useNavigate();

    const goTo = (path) => {
        navigate(path);

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <>
            <style>{`

                /* =====================================================
                   CERTED FOOTER — LIGHT / MODERN
                   Navy #0B2D6B · Blue #1E63E9 · Purple #7315C7
                   Orange #FF8A00 · Deep Orange #FF5A00 · White
                ===================================================== */

                .cf {
                    --navy: #0B2D6B;
                    --navy-dark: #071D47;
                    --blue: #1E63E9;
                    --purple: #7315C7;
                    --orange: #FF8A00;
                    --orange-deep: #FF5A00;
                    --soft: #F5F8FF;
                    --line: #E6ECF7;
                    --text: #475569;

                    width: 100%;
                    padding: 72px 0 0;

                    background: #FFFFFF;
                    color: var(--navy);

                    font-family: "DM Sans", "Inter", "Segoe UI", Arial, sans-serif;

                    box-sizing: border-box;
                }

                .cf *,
                .cf *::before,
                .cf *::after {
                    box-sizing: border-box;
                }

                .cf-shell {
                    width: min(1180px, calc(100% - 40px));
                    margin: 0 auto;
                }


                /* ---------- CTA CARD ---------- */

                .cf-cta {
                    position: relative;
                    overflow: hidden;

                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 40px;

                    padding: 52px 56px;

                    background: var(--navy);
                    border-radius: 28px;
                }

                .cf-cta::before,
                .cf-cta::after {
                    content: "";
                    position: absolute;
                    border-radius: 50%;
                    pointer-events: none;
                }

                .cf-cta::before {
                    width: 360px;
                    height: 360px;
                    right: -140px;
                    top: -190px;
                    border: 1px solid rgba(255, 255, 255, 0.12);
                }

                .cf-cta::after {
                    width: 200px;
                    height: 200px;
                    right: 60px;
                    bottom: -130px;
                    border: 1px solid rgba(255, 138, 0, 0.35);
                }

                .cf-cta-text {
                    position: relative;
                    z-index: 1;
                    max-width: 620px;
                }

                .cf-eyebrow {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;

                    margin-bottom: 14px;
                    padding: 6px 12px;

                    border-radius: 999px;
                    background: rgba(255, 255, 255, 0.10);

                    color: var(--orange);

                    font-size: 12px;
                    font-weight: 700;
                    letter-spacing: 1.2px;
                    text-transform: uppercase;
                }

                .cf-cta h2 {
                    margin: 0;

                    color: #FFFFFF;

                    font-family: "Manrope", "Inter", sans-serif;
                    font-size: clamp(28px, 3.6vw, 42px);
                    font-weight: 800;
                    line-height: 1.12;
                    letter-spacing: -1.2px;
                }

                .cf-cta h2 span {
                    color: var(--orange);
                }

                .cf-cta p {
                    margin: 14px 0 0;

                    color: rgba(255, 255, 255, 0.78);

                    font-size: 16px;
                    line-height: 1.7;
                }

                .cf-cta-actions {
                    position: relative;
                    z-index: 1;

                    display: flex;
                    gap: 12px;
                    flex-shrink: 0;
                }

                .cf-btn {
                    min-height: 52px;

                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 9px;

                    padding: 0 24px;

                    border-radius: 12px;
                    border: 1px solid transparent;

                    font-family: inherit;
                    font-size: 15px;
                    font-weight: 700;
                    white-space: nowrap;

                    cursor: pointer;

                    transition:
                        background 0.2s ease,
                        color 0.2s ease,
                        border-color 0.2s ease,
                        transform 0.2s ease;
                }

                .cf-btn:hover { transform: translateY(-2px); }

                .cf-btn-primary {
                    background: var(--orange);
                    color: var(--navy);
                }

                .cf-btn-primary:hover {
                    background: var(--orange-deep);
                    color: #FFFFFF;
                }

                .cf-btn-ghost {
                    background: transparent;
                    color: #FFFFFF;
                    border-color: rgba(255, 255, 255, 0.4);
                }

                .cf-btn-ghost:hover {
                    background: #FFFFFF;
                    color: var(--navy);
                    border-color: #FFFFFF;
                }


                /* ---------- MAIN GRID ---------- */

                .cf-main {
                    display: grid;
                    grid-template-columns: 1.7fr repeat(4, 1fr);
                    gap: 48px;

                    padding: 72px 0 56px;
                }

                .cf-logo {
                    width: fit-content;
                    display: block;

                    cursor: pointer;
                    user-select: none;
                }

                .cf-logo img {
                    display: block;
                    width: 170px;
                    max-width: 100%;
                    height: auto;
                    object-fit: contain;
                }

                .cf-desc {
                    max-width: 340px;
                    margin: 20px 0 26px;

                    color: var(--text);

                    font-size: 15px;
                    line-height: 1.75;
                }

                .cf-contact {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                .cf-contact a {
                    width: fit-content;

                    display: flex;
                    align-items: center;
                    gap: 12px;

                    color: var(--navy);

                    font-size: 15px;
                    font-weight: 500;
                    text-decoration: none;

                    transition: color 0.2s ease;
                }

                .cf-contact a:hover { color: var(--blue); }

                .cf-contact a span {
                    width: 38px;
                    height: 38px;

                    flex-shrink: 0;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    border-radius: 10px;
                    background: var(--soft);
                    color: var(--blue);
                }

                .cf-social {
                    display: flex;
                    gap: 10px;

                    margin-top: 24px;
                }

                .cf-social a {
                    width: 40px;
                    height: 40px;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    border: 1px solid var(--line);
                    border-radius: 12px;

                    color: var(--navy);
                    background: #FFFFFF;

                    transition:
                        background 0.2s ease,
                        color 0.2s ease,
                        border-color 0.2s ease,
                        transform 0.2s ease;
                }

                .cf-social a:hover {
                    background: var(--blue);
                    border-color: var(--blue);
                    color: #FFFFFF;
                    transform: translateY(-3px);
                }


                /* ---------- LINK COLUMNS ---------- */

                .cf-col h4 {
                    margin: 6px 0 22px;

                    color: var(--navy);

                    font-family: "Manrope", "Inter", sans-serif;
                    font-size: 15px;
                    font-weight: 800;
                    letter-spacing: 0.2px;
                }

                .cf-col h4::after {
                    content: "";

                    display: block;

                    width: 26px;
                    height: 3px;

                    margin-top: 10px;

                    border-radius: 3px;
                    background: var(--orange);
                }

                .cf-col button {
                    display: flex;
                    align-items: center;
                    gap: 6px;

                    margin: 0 0 14px;
                    padding: 0;

                    border: 0;
                    background: transparent;

                    color: var(--text);

                    font-family: inherit;
                    font-size: 15px;
                    text-align: left;

                    cursor: pointer;

                    transition:
                        color 0.2s ease,
                        transform 0.2s ease;
                }

                .cf-col button:hover {
                    color: var(--blue);
                    transform: translateX(4px);
                }


                /* ---------- STRIP + BOTTOM ---------- */

                .cf-strip {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 12px;

                    padding: 24px 0;

                    border-top: 1px solid var(--line);
                }

                .cf-chip {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;

                    padding: 9px 16px;

                    border-radius: 999px;
                    background: var(--soft);

                    color: var(--navy);

                    font-size: 13.5px;
                    font-weight: 600;
                }

                .cf-chip svg { color: var(--purple); }

                .cf-bottom {
                    background: var(--soft);
                    border-top: 1px solid var(--line);
                }

                .cf-bottom .cf-shell {
                    min-height: 68px;

                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 20px;
                }

                .cf-bottom p {
                    margin: 0;

                    color: var(--text);

                    font-size: 14px;
                }

                .cf-bottom-links {
                    display: flex;
                    align-items: center;
                    gap: 22px;
                }

                .cf-bottom-links button {
                    padding: 0;

                    border: 0;
                    background: transparent;

                    color: var(--text);

                    font-family: inherit;
                    font-size: 14px;

                    cursor: pointer;

                    transition: color 0.2s ease;
                }

                .cf-bottom-links button:hover { color: var(--blue); }


                /* ---------- RESPONSIVE ---------- */

                @media (max-width: 1080px) {

                    .cf-main {
                        grid-template-columns: repeat(4, 1fr);
                        gap: 40px 32px;
                    }

                    .cf-brand {
                        grid-column: span 4;
                    }

                    .cf-cta {
                        flex-direction: column;
                        align-items: flex-start;
                        padding: 44px 40px;
                    }
                }

                @media (max-width: 760px) {

                    .cf { padding-top: 48px; }

                    .cf-cta { padding: 36px 26px; border-radius: 22px; }

                    .cf-cta-actions {
                        width: 100%;
                        flex-direction: column;
                    }

                    .cf-btn { width: 100%; }

                    .cf-main {
                        grid-template-columns: repeat(2, 1fr);
                        padding: 52px 0 40px;
                    }

                    .cf-brand { grid-column: span 2; }

                    .cf-bottom .cf-shell {
                        flex-direction: column;
                        justify-content: center;
                        padding: 18px 0;
                        gap: 10px;
                        text-align: center;
                    }
                }

                @media (max-width: 420px) {

                    .cf-main { grid-template-columns: 1fr; }
                    .cf-brand { grid-column: span 1; }
                }

                @media (prefers-reduced-motion: reduce) {

                    .cf *,
                    .cf *::before,
                    .cf *::after {
                        transition: none !important;
                        animation: none !important;
                    }
                }

            `}</style>


            <footer className="cf">

                <div className="cf-shell">

                    {/* ================= CTA ================= */}

                    <section className="cf-cta">

                        <div className="cf-cta-text">

                            <span className="cf-eyebrow">
                                <Sparkles size={13} />
                                Grow With CertED
                            </span>

                            <h2>
                                Let's Build Better{" "}
                                <span>Learning Opportunities.</span>
                            </h2>

                            <p>
                                Connect with trainers, institutions,
                                recruiters and organizations through
                                the CertED professional training ecosystem.
                            </p>

                        </div>

                        <div className="cf-cta-actions">

                            <button
                                type="button"
                                className="cf-btn cf-btn-primary"
                                onClick={() => goTo("/trainer-register")}
                            >
                                <GraduationCap size={17} />
                                Join as Trainer
                                <ArrowRight size={16} />
                            </button>

                            <button
                                type="button"
                                className="cf-btn cf-btn-ghost"
                                onClick={() => goTo("/partner-register")}
                            >
                                <Handshake size={17} />
                                Become a Partner
                            </button>

                        </div>

                    </section>


                    {/* ================= MAIN ================= */}

                    <div className="cf-main">

                        <div className="cf-brand">

                            <div
                                className="cf-logo"
                                onClick={() => goTo("/")}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                        goTo("/");
                                    }
                                }}
                            >
                                <img src={certedLogo} alt="WorkDo" />
                            </div>

                            <p className="cf-desc">
                                A professional training ecosystem
                                connecting expertise, learning and
                                opportunity across institutions,
                                businesses and professionals.
                            </p>

                            <div className="cf-contact">

                                <a href="mailto:support@certedtechnologies.com">
                                    <span><Mail size={17} /></span>
                                    support@certedtechnologies.com
                                </a>

                                <a href="tel:+919009015026">
                                    <span><Phone size={17} /></span>
                                    +91 9009015026
                                </a>

                            </div>

                            <div className="cf-social">

                                {socials.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={item.label}
                                    >
                                        {item.stroke ? (
                                            <svg
                                                viewBox="0 0 24 24"
                                                width={item.size}
                                                height={item.size}
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <rect x="3" y="3" width="18" height="18" rx="5" />
                                                <circle cx="12" cy="12" r="4" />
                                                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                                            </svg>
                                        ) : (
                                            <svg
                                                viewBox="0 0 24 24"
                                                width={item.size}
                                                height={item.size}
                                                fill="currentColor"
                                            >
                                                <path d={item.d} />
                                            </svg>
                                        )}
                                    </a>
                                ))}

                            </div>

                        </div>

                        {columns.map((col) => (
                            <div className="cf-col" key={col.title}>

                                <h4>{col.title}</h4>

                                {col.links.map((link) => (
                                    <button
                                        key={link.label}
                                        type="button"
                                        onClick={() => goTo(link.path)}
                                    >
                                        {link.label}
                                    </button>
                                ))}

                            </div>
                        ))}

                    </div>


                    {/* ================= STRIP ================= */}

                    <div className="cf-strip">

                        <span className="cf-chip">
                            <GraduationCap size={15} />
                            Professional Training Ecosystem
                        </span>

                        <span className="cf-chip">
                            <Handshake size={15} />
                            Trainers &amp; Partners
                        </span>

                        <span className="cf-chip">
                            <MapPin size={15} />
                            Pan India Network
                        </span>

                    </div>

                </div>


                {/* ================= BOTTOM ================= */}

                <div className="cf-bottom">

                    <div className="cf-shell">

                        <p>
                            © {new Date().getFullYear()} CertED
                            Technologies. All rights reserved.
                        </p>

                        <div className="cf-bottom-links">

                            <button type="button" onClick={() => goTo("/privacy-policy")}>
                                Privacy
                            </button>

                            <button type="button" onClick={() => goTo("/terms")}>
                                Terms
                            </button>

                            <button type="button" onClick={() => goTo("/contact")}>
                                Contact
                            </button>

                        </div>

                    </div>

                </div>

            </footer>
        </>
    );
}