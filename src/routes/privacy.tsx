import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  RiShieldCheckLine,
  RiArrowLeftLine,
  RiLockLine,
  RiDatabase2Line,
  RiEyeOffLine,
  RiMailLine,
  RiPhoneLine,
  RiMapPinLine,
  RiCheckLine,
  RiFileTextLine,
  RiCompassLine,
} from "@remixicon/react";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});

const sections = [
  { id: "philosophy", title: "1. Our Sanctuary Privacy Philosophy" },
  { id: "collection", title: "2. Information We Collect" },
  { id: "usage", title: "3. How We Use Your Data" },
  { id: "security", title: "4. Data Security & Storage" },
  { id: "sharing", title: "5. Information Sharing & Transfers" },
  { id: "cookies", title: "6. Cookies & Tracking Technologies" },
  { id: "rights", title: "7. Your Rights (GDPR, CCPA, Global)" },
  { id: "retention", title: "8. Data Retention & Sanctuary Archives" },
  { id: "contact", title: "9. Contact the Data Protection Officer" },
];

function PrivacyPage() {
  const [activeSection, setActiveSection] = useState("philosophy");

  return (
    <div className="min-h-screen bg-[#FBF9F4] text-[#1A2238]">
      {/* HEADER NAV */}
      <header className="sticky top-0 z-50 bg-[#0B1F3A] border-b border-[#C9A96E]/20 shadow-md">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <span className="w-8 h-8 rounded-full border border-[#C9A96E]/40 flex items-center justify-center text-[#C9A96E] transition-transform group-hover:-translate-x-1">
              <RiArrowLeftLine size={16} />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif font-bold text-[18px] sm:text-[20px] text-[#C9A96E]">SOLÈNE</span>
              <span className="text-[8px] font-semibold uppercase mt-0.5 tracking-[0.25em] text-white/60">Hotels & Resorts</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-[12px] uppercase tracking-[0.14em] text-white/80">
            <Link to="/" hash="destinations" className="hover:text-[#C9A96E] transition-colors">Destinations</Link>
            <Link to="/" hash="rooms" className="hover:text-[#C9A96E] transition-colors">Sanctuaries</Link>
            <Link to="/" hash="experiences" className="hover:text-[#C9A96E] transition-colors">Experiences</Link>
            <Link to="/" hash="about" className="hover:text-[#C9A96E] transition-colors">About</Link>
            <Link to="/" hash="contact" className="hover:text-[#C9A96E] transition-colors">Contact</Link>
          </div>

          <Link
            to="/"
            hash="rooms"
            className="btn-bronze !py-[9px] !px-6 !text-[11px] !border-[#C9A96E] !text-[#C9A96E] !bg-transparent hover:!bg-[#C9A96E] hover:!text-[#0B1F3A]"
          >
            Reserve Stay
          </Link>
        </div>
      </header>

      {/* HERO BANNER */}
      <section className="relative bg-[#0B1F3A] text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(#C9A96E_1px,transparent_1px)] [background-size:24px_24px]" />
        </div>
        <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#C9A96E] mb-4">
            <Link to="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span>Legal & Privacy</span>
          </div>
          <h1 className="font-serif text-[38px] sm:text-[54px] lg:text-[64px] leading-tight font-bold text-white max-w-3xl">
            Privacy Policy & Guest Data Charter
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] sm:text-[18px] text-white/75 font-light leading-relaxed">
            At SOLÈNE Hotels & Resorts, discretion is the cornerstone of hospitality. We honor the quietude and sanctity of your personal life with world-class security and transparency.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-[12px] text-[#C9A96E]/90">
            <span className="flex items-center gap-2">
              <RiShieldCheckLine size={16} /> ISO 27001 & GDPR Compliant
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]/40" />
            <span>Last Updated: August 2026</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]/40" />
            <span>Version 4.2</span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT WITH STICKY TOC */}
      <main className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* SIDEBAR TABLE OF CONTENTS */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 bg-white p-6 sm:p-8 rounded-[18px] border border-[#0B1F3A]/10 shadow-sm">
              <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-[#0B1F3A]/10">
                <RiFileTextLine size={18} className="text-[#C9A96E]" />
                <h3 className="font-serif font-bold text-[18px] text-[#0B1F3A]">Table of Contents</h3>
              </div>
              <nav className="space-y-1.5 text-[13px]">
                {sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    onClick={() => setActiveSection(sec.id)}
                    className={`block py-2 px-3 rounded-lg transition-colors leading-snug ${activeSection === sec.id
                      ? "bg-[#0B1F3A] text-[#C9A96E] font-medium"
                      : "text-[#6B7280] hover:text-[#0B1F3A] hover:bg-[#F5EFE4]/60"
                      }`}
                  >
                    {sec.title}
                  </a>
                ))}
              </nav>

              <div className="mt-8 pt-6 border-t border-[#0B1F3A]/10 text-[12px] text-[#6B7280]">
                <p className="font-medium text-[#0B1F3A] mb-1">Direct Privacy Hotline</p>
                <p>Concierge DPO Office:</p>
                <a href="mailto:privacy@solenehotels.com" className="text-[#C9A96E] font-semibold hover:underline block mt-1">
                  privacy@solenehotels.com
                </a>
              </div>
            </div>
          </aside>

          {/* POLICY BODY */}
          <div className="lg:col-span-8 space-y-16 text-[15px] leading-[1.8] text-[#1A2238]/90">
            {/* 1 */}
            <section id="philosophy" className="scroll-mt-32">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A96E] mb-3">
                <RiCompassLine size={16} /> Section 01
              </div>
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                1. Our Sanctuary Privacy Philosophy
              </h2>
              <p>
                SOLÈNE Hotels & Resorts operates under a single foundational commitment: true luxury is imperceptible, restorative, and profoundly respectful of privacy. Whether you reside in our overwater pavilions in the Baa Atoll, our mountain chalets in the Swiss Alps, or our tranquil retreat in Arashiyama Kyoto, your peace of mind is preserved by strict governance and architectural privacy.
              </p>
              <p className="mt-4">
                This Privacy Policy explains how SOLÈNE Global Hospitality Collection S.A. and its regional sanctuary operators collect, protect, utilize, and retain your personal data when you interact with our digital platforms, make reservations, or experience our hospitality in person.
              </p>
            </section>

            {/* 2 */}
            <section id="collection" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A96E] mb-3">
                <RiDatabase2Line size={16} /> Section 02
              </div>
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                2. Information We Collect
              </h2>
              <p>
                To provide tailored sanctuary experiences without friction, we collect specific categories of personal data:
              </p>
              <div className="mt-6 space-y-4">
                <div className="p-5 rounded-xl bg-white border border-[#0B1F3A]/8">
                  <h4 className="font-serif font-bold text-[17px] text-[#0B1F3A]">Identity & Reservation Particulars</h4>
                  <p className="mt-1 text-[14px] text-[#6B7280]">
                    Full legal name, title, date of birth, passport/national identity documentation (as mandated by international border and tourism authorities), billing address, email address, and direct telephone contact.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-white border border-[#0B1F3A]/8">
                  <h4 className="font-serif font-bold text-[17px] text-[#0B1F3A]">Stay Preferences & Bespoke Curations</h4>
                  <p className="mt-1 text-[14px] text-[#6B7280]">
                    Dietary requirements, pillow and scent menu preferences, sleep ritual selections, spa therapist specifications, and excursion interests requested directly by you.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-white border border-[#0B1F3A]/8">
                  <h4 className="font-serif font-bold text-[17px] text-[#0B1F3A]">Financial & Payment Verification</h4>
                  <p className="mt-1 text-[14px] text-[#6B7280]">
                    Encrypted payment tokens, credit card details processed via certified PCI-DSS Level 1 payment gateways, billing reconciliation details, and deposit authorizations. We never store raw credit card numbers on hotel-level systems.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-white border border-[#0B1F3A]/8">
                  <h4 className="font-serif font-bold text-[17px] text-[#0B1F3A]">Digital Interaction & Analytics</h4>
                  <p className="mt-1 text-[14px] text-[#6B7280]">
                    Device IP address, browser type, geographic regional identifier, referral source, page navigation timestamps, and anonymized user flow to optimize site speed and reservation usability.
                  </p>
                </div>
              </div>
            </section>

            {/* 3 */}
            <section id="usage" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A96E] mb-3">
                <RiEyeOffLine size={16} /> Section 03
              </div>
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                3. How We Use Your Data
              </h2>
              <p>
                Your data is utilized strictly for lawful purposes directly connected with delivering unparalleled hospitality:
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  "Processing and confirming suite, villa, or retreat bookings across our international properties.",
                  "Coordinating bespoke arrivals including seaplane manifests, helicopter transfers, and chauffeured fleets.",
                  "Calibrating your in-suite environment (temperature, hypoallergenic linens, botanic amenities) prior to check-in.",
                  "Complying with statutory reporting requirements of local municipal and national health authorities.",
                  "Delivering our quarterly editorial publication 'The Solène Journal' (only with your explicit opt-in consent).",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[14px]">
                    <span className="w-5 h-5 rounded-full bg-[#C9A96E]/20 text-[#0B1F3A] flex items-center justify-center shrink-0 mt-0.5">
                      <RiCheckLine size={13} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 4 */}
            <section id="security" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A96E] mb-3">
                <RiLockLine size={16} /> Section 04
              </div>
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                4. Data Security & Storage
              </h2>
              <p>
                We employ military-grade AES-256 encryption at rest and TLS 1.3 cryptographic protocols in transit. Our servers are hosted in ISO 27001-certified enterprise data centres located in Switzerland and the European Union, with continuous vulnerability monitoring, multi-factor hardware keys, and strict physical access perimeters.
              </p>
              <p className="mt-4">
                Internal access to guest profiles is restricted strictly on a need-to-know basis (e.g., your designated Head Concierge, Executive Chef for dietary safeguards, or Spa Director).
              </p>
            </section>

            {/* 5 */}
            <section id="sharing" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A96E] mb-3">
                <RiShieldCheckLine size={16} /> Section 05
              </div>
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                5. Information Sharing & Transfers
              </h2>
              <p>
                <strong>We never sell, lease, or monetize guest information under any circumstances.</strong> We share data solely with:
              </p>
              <ul className="mt-3 list-disc pl-6 space-y-2 text-[14px]">
                <li>Our affiliated SOLÈNE sanctuary operating entities responsible for your specific itinerary.</li>
                <li>Vetted logistics providers (e.g. licensed marine pilots, certified mountain guides, executive drivers) strictly for execution of your chosen journeys.</li>
                <li>Governmental bodies, customs, and immigration authorities when legally mandated under subpoena or regulatory statute.</li>
              </ul>
            </section>

            {/* 6 */}
            <section id="cookies" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                6. Cookies & Tracking Technologies
              </h2>
              <p>
                We use cookies sparingly to preserve your digital serenity. Strictly necessary cookies enable the reservation cart and secure login sessions. Performance cookies help us identify slow network routes and visual rendering bottlenecks. You can manage or disable non-essential cookies at any time via your browser settings.
              </p>
            </section>

            {/* 7 */}
            <section id="rights" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                7. Your Rights (GDPR, CCPA & Global Protections)
              </h2>
              <p>
                Regardless of your country of residence, SOLÈNE affords all guests the highest global standards of privacy rights:
              </p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4 text-[14px]">
                <div className="p-4 bg-white rounded-lg border border-[#0B1F3A]/8">
                  <strong>Right to Access:</strong> You may request a complete portable copy of your guest dossier at any time.
                </div>
                <div className="p-4 bg-white rounded-lg border border-[#0B1F3A]/8">
                  <strong>Right to Rectification:</strong> You may correct inaccurate or out-of-date preferences effortlessly.
                </div>
                <div className="p-4 bg-white rounded-lg border border-[#0B1F3A]/8">
                  <strong>Right to Erasure ("Right to be Forgotten"):</strong> Request complete deletion of your profile upon conclusion of statutory tax retention periods.
                </div>
                <div className="p-4 bg-white rounded-lg border border-[#0B1F3A]/8">
                  <strong>Right to Restrict Processing:</strong> Limit how your personal information is utilized during legal verification.
                </div>
              </div>
            </section>

            {/* 8 */}
            <section id="retention" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                8. Data Retention & Sanctuary Archives
              </h2>
              <p>
                Reservation and accounting records are retained for seven (7) years to satisfy international fiscal audits. Bespoke preference dossiers (e.g. pillow firmness, dietary allergies) are preserved for active guests to ensure continuity across future stays, and are expunged automatically after five (5) years of inactivity unless renewed by you.
              </p>
            </section>

            {/* 9 */}
            <section id="contact" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                9. Contact the Data Protection Officer
              </h2>
              <p>
                To exercise any privacy rights, request data clarification, or discuss our security protocols, please reach our dedicated Global Data Protection Officer:
              </p>
              <div className="mt-6 p-8 bg-[#0B1F3A] text-white rounded-[20px] shadow-lg border border-[#C9A96E]/30">
                <h4 className="font-serif text-[22px] font-bold text-[#C9A96E]">Office of the Data Protection Officer</h4>
                <p className="text-white/80 text-[14px] mt-1">SOLÈNE Hotels & Resorts Global Headquarters</p>
                <div className="mt-6 space-y-3 text-[14px]">
                  <div className="flex items-center gap-3 text-white/90">
                    <RiMailLine size={18} className="text-[#C9A96E]" />
                    <a href="mailto:privacy@solenehotels.com" className="hover:text-[#C9A96E] transition-colors">
                      privacy@solenehotels.com
                    </a>
                  </div>

                  <div className="flex items-start gap-3 text-white/90">
                    <RiMapPinLine size={18} className="text-[#C9A96E] mt-1" />
                    <span>Solène House, 4 Sanctuary Lane, Mayfair, London W1K 2QR, United Kingdom</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#0B1F3A] text-white/70 border-t border-[#C9A96E]/20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-[13px]">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <span className="font-serif text-[20px] font-bold text-[#C9A96E]">SOLÈNE</span>
            <span className="hidden sm:inline text-white/30">|</span>
            <span>© {new Date().getFullYear()} Solène Hotels & Resorts. All rights reserved.</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-[12px] uppercase tracking-wider text-white/80">
            <Link to="/privacy" className="text-[#C9A96E] font-medium">Privacy</Link>
            <Link to="/terms" className="hover:text-[#C9A96E] transition-colors">Terms</Link>
            <Link to="/" hash="destinations" className="hover:text-[#C9A96E] transition-colors">Destinations</Link>
            <Link to="/" hash="contact" className="hover:text-[#C9A96E] transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
