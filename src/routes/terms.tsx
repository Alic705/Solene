import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  RiShieldLine,
  RiArrowLeftLine,
  RiFileList3Line,
  RiCalendarCheckLine,
  RiTimeLine,
  RiVolumeMuteLine,
  RiHeartPulseLine,
  RiScales3Line,
  RiMailLine,
  RiPhoneLine,
  RiMapPinLine,
  RiCheckLine,
  RiAlertLine,
} from "@remixicon/react";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});

const sections = [
  { id: "charter", title: "1. Acceptance & The Sanctuary Charter" },
  { id: "reservations", title: "2. Reservations, Deposits & Pricing" },
  { id: "cancellations", title: "3. Cancellations & Rescheduling Policy" },
  { id: "arrival", title: "4. Check-in, Check-out & Transfers" },
  { id: "etiquette", title: "5. Quietude, Drones & Sanctuary Etiquette" },
  { id: "wellness", title: "6. Wilderness Excursions & Spa Disclaimers" },
  { id: "family", title: "7. Children & Pet Sanctuary Guidelines" },
  { id: "liability", title: "8. Limitation of Liability & Force Majeure" },
  { id: "governing", title: "9. Governing Law & Dispute Resolution" },
];

function TermsPage() {
  const [activeSection, setActiveSection] = useState("charter");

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
            <span>Legal & Terms</span>
          </div>
          <h1 className="font-serif text-[38px] sm:text-[54px] lg:text-[64px] leading-tight font-bold text-white max-w-3xl">
            Terms of Service & Guest Charter
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] sm:text-[18px] text-white/75 font-light leading-relaxed">
            Welcome to SOLÈNE Hotels & Resorts. Our terms are designed to preserve the peaceful harmony, safety, and mutual respect of all guests and the natural ecosystems we inhabit.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-[12px] text-[#C9A96E]/90">
            <span className="flex items-center gap-2">
              <RiShieldLine size={16} /> Certified Hospitality Standard
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]/40" />
            <span>Effective Date: August 2026</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]/40" />
            <span>Applies to All Global Sanctuaries</span>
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
                <RiFileList3Line size={18} className="text-[#C9A96E]" />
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
                <p className="font-medium text-[#0B1F3A] mb-1">Reservation Questions?</p>
                <p>24/7 Global Concierge Team:</p>
                <a href="mailto:stays@solenehotels.com" className="text-[#C9A96E] font-semibold hover:underline block mt-1">
                  stays@solenehotels.com
                </a>
              </div>
            </div>
          </aside>

          {/* TERMS BODY */}
          <div className="lg:col-span-8 space-y-16 text-[15px] leading-[1.8] text-[#1A2238]/90">
            {/* 1 */}
            <section id="charter" className="scroll-mt-32">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A96E] mb-3">
                Section 01
              </div>
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                1. Acceptance & The Sanctuary Charter
              </h2>
              <p>
                By confirming a reservation, accessing our digital platforms, or checking into any SOLÈNE Hotel, Resort, or Botanical Estate worldwide, you enter into a binding contractual agreement with SOLÈNE Global Hospitality Collection S.A. and its regional operating affiliates.
              </p>
              <p className="mt-4">
                Every guest agrees to abide by our <strong>Sanctuary Charter</strong>: an agreement to cherish the calm environment, honour ecological preservation mandates, and treat fellow guests and sanctuary artisans with the utmost dignity.
              </p>
            </section>

            {/* 2 */}
            <section id="reservations" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A96E] mb-3">
                <RiCalendarCheckLine size={16} /> Section 02
              </div>
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                2. Reservations, Deposits & Pricing
              </h2>
              <p>
                All room, suite, and private estate rates are quoted in US Dollars (USD) or local statutory currency, subject to applicable municipal hospitality duties, value-added taxes (VAT), and sustainable ecological preservation surcharges (1.5%).
              </p>
              <div className="mt-6 space-y-4">
                <div className="p-5 rounded-xl bg-white border border-[#0B1F3A]/8">
                  <h4 className="font-serif font-bold text-[17px] text-[#0B1F3A]">Deposit Requirements</h4>
                  <p className="mt-1 text-[14px] text-[#6B7280]">
                    A non-refundable deposit of one night's stay (or 50% for multi-bedroom private villas) is required at the time of reservation to secure your sanctuary dates.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-white border border-[#0B1F3A]/8">
                  <h4 className="font-serif font-bold text-[17px] text-[#0B1F3A]">Rate Guarantee</h4>
                  <p className="mt-1 text-[14px] text-[#6B7280]">
                    Once a reservation confirmation number has been issued, your booked nightly rate is locked and guaranteed against any subsequent seasonal price increases.
                  </p>
                </div>
              </div>
            </section>

            {/* 3 */}
            <section id="cancellations" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A96E] mb-3">
                <RiTimeLine size={16} /> Section 03
              </div>
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                3. Cancellations & Rescheduling Policy
              </h2>
              <p>
                We understand that itineraries require flexibility. Our tiered cancellation schedule is formulated as follows:
              </p>
              <div className="mt-4 space-y-3">
                <div className="flex items-start gap-3 text-[14px] p-4 bg-white rounded-lg border border-[#0B1F3A]/8">
                  <span className="w-6 h-6 rounded-full bg-[#C9A96E]/20 text-[#0B1F3A] flex items-center justify-center shrink-0 mt-0.5 font-bold text-[12px]">
                    ✓
                  </span>
                  <div>
                    <strong>Standard Sanctuaries (14+ Days Notice):</strong> Cancellations received at least 14 days prior to arrival date will receive a 100% refund of all deposits paid, or a 110% sanctuary credit valid for 24 months.
                  </div>
                </div>
                <div className="flex items-start gap-3 text-[14px] p-4 bg-white rounded-lg border border-[#0B1F3A]/8">
                  <span className="w-6 h-6 rounded-full bg-[#C9A96E]/20 text-[#0B1F3A] flex items-center justify-center shrink-0 mt-0.5 font-bold text-[12px]">
                    !
                  </span>
                  <div>
                    <strong>Late Cancellations (7 to 13 Days Notice):</strong> The initial deposit is retained; remaining balances are refunded or credited towards future stays.
                  </div>
                </div>
                <div className="flex items-start gap-3 text-[14px] p-4 bg-white rounded-lg border border-[#0B1F3A]/8">
                  <span className="w-6 h-6 rounded-full bg-red-100 text-red-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[12px]">
                    ✕
                  </span>
                  <div>
                    <strong>Under 7 Days Notice / No-Show:</strong> 100% of the total reserved stay is charged. No refunds are permitted due to the limited capacity and bespoke provisioning of each sanctuary.
                  </div>
                </div>
              </div>
            </section>

            {/* 4 */}
            <section id="arrival" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                4. Check-in, Check-out & Arrival Transfers
              </h2>
              <ul className="space-y-3 text-[14px]">
                <li className="flex items-start gap-3">
                  <RiCheckLine size={18} className="text-[#C9A96E] shrink-0 mt-1" />
                  <span><strong>Check-in Time:</strong> 15:00 hours local time. Early check-in is subject to availability and can be requested via your dedicated Concierge.</span>
                </li>
                <li className="flex items-start gap-3">
                  <RiCheckLine size={18} className="text-[#C9A96E] shrink-0 mt-1" />
                  <span><strong>Check-out Time:</strong> 12:00 hours local time. Complimentary late departure until 14:00 is extended to suite and private villa guests where possible.</span>
                </li>
                <li className="flex items-start gap-3">
                  <RiCheckLine size={18} className="text-[#C9A96E] shrink-0 mt-1" />
                  <span><strong>Specialty Transfers:</strong> Seaplane (Maldives), boat, or helicopter transfers operate strictly under daylight visual flight regulations and local weather advisories.</span>
                </li>
              </ul>
            </section>

            {/* 5 */}
            <section id="etiquette" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A96E] mb-3">
                <RiVolumeMuteLine size={16} /> Section 05
              </div>
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                5. Quietude, Drones & Sanctuary Etiquette
              </h2>
              <div className="p-6 rounded-2xl bg-[#0B1F3A] text-white space-y-4">
                <div className="flex items-center gap-3 text-[#C9A96E]">
                  <RiAlertLine size={20} />
                  <span className="font-serif text-[18px] font-bold">Strict Wildlife & Privacy Protection</span>
                </div>
                <p className="text-[14px] leading-relaxed text-white/80">
                  To safeguard native fauna, nesting birds, and the absolute privacy of all residents, <strong>unmanned aerial vehicles (drones) are strictly prohibited</strong> on or above all SOLÈNE properties without written approval from the General Manager.
                </p>
                <p className="text-[14px] leading-relaxed text-white/80">
                  All public grounds, hot springs, and reflection pools observe <strong>Quiet Hours between 22:00 and 07:00</strong>. Mobile phone ringers should be placed in silent mode in shared lounge and dining spaces.
                </p>
              </div>
            </section>

            {/* 6 */}
            <section id="wellness" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A96E] mb-3">
                <RiHeartPulseLine size={16} /> Section 06
              </div>
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                6. Wilderness Excursions & Spa Disclaimers
              </h2>
              <p>
                Our guided experiences (including Dawn Shinrin-yoku, alpine ridge ascents, glacial canoeing, and deep forest bathing) take place in authentic wilderness environments. Guests participate voluntarily with awareness of inherent natural elements.
              </p>
              <p className="mt-4">
                Before undertaking high-intensity excursions or thermal volcanic stone rituals, guests must disclose any cardiovascular, respiratory, or musculoskeletal conditions to our resident health practitioner.
              </p>
            </section>

            {/* 7 */}
            <section id="family" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                7. Children & Pet Sanctuary Guidelines
              </h2>
              <p>
                Certain sanctuaries (e.g. The Meadow Villa, Tuscany Hills) welcome families with children of all ages, offering bespoke naturalist programs. Other retreats (such as Solène Baa Atoll Overwater Villas) observe an adult-focused atmosphere (minimum age 12) for safety over open lagoons.
              </p>
              <p className="mt-4">
                Well-behaved companion animals (up to 15 kg) are welcome in designated ground-level villas at select botanical estates with advance reservation and pet deposit.
              </p>
            </section>

            {/* 8 */}
            <section id="liability" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                8. Limitation of Liability & Force Majeure
              </h2>
              <p>
                SOLÈNE shall not be held liable for failure or delay in fulfilling contractual obligations caused by extraordinary events beyond reasonable control (Acts of God, volcanic activity, typhoons, international airspace closures, government travel restrictions). Comprehensive travel insurance is strongly recommended for every guest.
              </p>
            </section>

            {/* 9 */}
            <section id="governing" className="scroll-mt-32 pt-8 border-t border-[#0B1F3A]/10">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C9A96E] mb-3">
                <RiScales3Line size={16} /> Section 09
              </div>
              <h2 className="font-serif text-[28px] sm:text-[34px] text-[#0B1F3A] font-bold mb-4">
                9. Governing Law & Dispute Resolution
              </h2>
              <p>
                These terms shall be governed by and construed in accordance with the laws of Switzerland, with jurisdiction conferred to the competent courts of the Canton of Geneva, without prejudice to mandatory consumer protection laws in the guest's country of primary residence.
              </p>
              <div className="mt-8 p-8 bg-[#0B1F3A] text-white rounded-[20px] shadow-lg border border-[#C9A96E]/30">
                <h4 className="font-serif text-[22px] font-bold text-[#C9A96E]">Legal & Reservations Assistance</h4>
                <p className="text-white/80 text-[14px] mt-1">For contract inquiries, private buyouts, or terms clarifications:</p>
                <div className="mt-6 space-y-3 text-[14px]">
                  <div className="flex items-center gap-3 text-white/90">
                    <RiMailLine size={18} className="text-[#C9A96E]" />
                    <a href="mailto:legal@solenehotels.com" className="hover:text-[#C9A96E] transition-colors">
                      legal@solenehotels.com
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
            <Link to="/privacy" className="hover:text-[#C9A96E] transition-colors">Privacy</Link>
            <Link to="/terms" className="text-[#C9A96E] font-medium">Terms</Link>
            <Link to="/" hash="destinations" className="hover:text-[#C9A96E] transition-colors">Destinations</Link>
            <Link to="/" hash="contact" className="hover:text-[#C9A96E] transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
