import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, useMemo } from "react";
import { toast } from "sonner";
import {
  RiLeafLine, RiRestaurant2Line, RiShiningLine, RiPlaneLine, RiWifiLine,
  RiFireLine, RiShirtLine, RiCompassLine, RiMoonClearLine, RiAwardLine,
  RiPlantLine, RiArrowRightUpLine, RiArrowRightLine, RiPlayFill, RiStarFill,
  RiInstagramLine, RiPinterestLine, RiLinkedinLine, RiMenuLine, RiCloseLine,
  RiCalendarLine, RiUserLine, RiCheckLine, RiShieldCheckLine, RiInformationLine,
  RiGlobalLine, RiTimeLine, RiSparklingLine, RiCoupon3Line, RiVolumeUpLine,
  RiVolumeMuteLine,
} from "@remixicon/react";
import type { RemixiconComponentType } from "@remixicon/react";

type IconType = RemixiconComponentType;

export const Route = createFileRoute("/")({
  component: Index,
});

/* -------------------------------------------------------------------------- */
/*                               DATA DEFINITIONS                             */
/* -------------------------------------------------------------------------- */

const destinations = [
  {
    id: "maldives",
    name: "Solène Baa Atoll",
    location: "Maldives",
    tag: "UNESCO Biosphere",
    desc: "Overwater stilt pavilions perched above a private coral lagoon with direct ocean stairways and marine bioluminescence.",
    img: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80",
    price: "From $1,450 / night",
    temp: "29°C · Tropical Lagoon",
    features: ["Private Lagoon", "House Reef", "Seaplane Transfer"],
  },
  {
    id: "kyoto",
    name: "Solène Arashiyama",
    location: "Kyoto, Japan",
    tag: "Ancient Cedar Reserve",
    desc: "Secluded along the Katsura River among 400-year-old moss gardens, cedar forests, and traditional tea pavilions.",
    img: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200&q=80",
    price: "From $890 / night",
    temp: "21°C · Forest Mist",
    features: ["Onsen Bathing", "Tea Master", "Bamboo Grove"],
  },
  {
    id: "alps",
    name: "Solène Val d'Hérens",
    location: "Swiss Alps",
    tag: "High Alpine Sanctuaries",
    desc: "A timber and local schist retreat facing dramatic glacial summits, natural thermal springs, and silent larch woods.",
    img: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?w=1200&q=80",
    price: "From $780 / night",
    temp: "14°C · Alpine Breeze",
    features: ["Thermal Springs", "Ski In/Out", "Glacier Vistas"],
  },
  {
    id: "patagonia",
    name: "Solène Torres del Paine",
    location: "Patagonia, Chile",
    tag: "Pristine Wilderness",
    desc: "Positioned at the edge of glacial lakes and granite massifs, where wild guanacos roam and silence stretches for miles.",
    img: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=1200&q=80",
    price: "From $1,250 / night",
    temp: "12°C · Crisp Glacial Air",
    features: ["Private Estancia", "Fjord Cruising", "Heli-Trek"],
  },
  {
    id: "bali",
    name: "Solène Ayung Valley",
    location: "Ubud, Bali",
    tag: "Sacred River Reserve",
    desc: "Suspended in the canopy of the Ayung River gorge, featuring tiered infinity plunge pools and holistic Ayurvedic healing.",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80",
    price: "From $620 / night",
    temp: "27°C · Lush Rainforest",
    features: ["Ayurvedic Spa", "River Cascades", "Organic Farm"],
  },
  {
    id: "tuscany",
    name: "Solène Val d'Orcia",
    location: "Tuscany, Italy",
    tag: "Centuries-old Olive Estate",
    desc: "Restored 17th-century stone farmsteads among undulating golden hills, biodynamic vineyards, and thermal stone basins.",
    img: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=1200&q=80",
    price: "From $720 / night",
    temp: "24°C · Golden Tuscan Sun",
    features: ["Wine Cellar", "Thermal Pools", "Truffle Foraging"],
  },
];

const rooms = [
  {
    id: "canopy",
    badge: "FOREST RETREAT",
    name: "The Canopy Room",
    destination: "Solène Val d'Hérens & Ubud",
    desc: "Suspended amongst ancient boughs with floor-to-ceiling panoramic glass, a copper soaking tub, and birdsong at daybreak.",
    features: ["King Bed", "52 m²", "Forest Canopy View", "Hammered Copper Bath", "Sleep Ritual Included"],
    price: "From $380 / night",
    priceNum: 380,
    img: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=1600&q=80",
    detail: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=900&q=80",
  },
  {
    id: "riverstone",
    badge: "RIVERSIDE SANCTUARY",
    name: "The Riverstone Suite",
    destination: "Solène Arashiyama, Kyoto",
    desc: "A private pavilion above a living alpine river with hand-carved stone baths, driftwood furniture, and outdoor cedar terrace.",
    features: ["King Bed", "88 m²", "River Soundscape", "Private Stone Pool", "Onsen Water In-Suite"],
    price: "From $690 / night",
    priceNum: 690,
    img: "https://images.unsplash.com/photo-1610530460358-dc7c30a4f9f7?w=1600&q=80",
    detail: "https://images.unsplash.com/photo-1551776235-dde6d482980b?w=900&q=80",
  },
  {
    id: "meadow",
    badge: "PRIVATE ESTATE VILLA",
    name: "The Meadow Villa",
    destination: "Solène Val d'Orcia, Tuscany",
    desc: "An entire private valley estate with a heated basalt infinity pool at the forest border, outdoor fire gathering deck, and stargazing terrace.",
    features: ["2 Master Bedrooms", "240 m²", "Private Basalt Pool", "Private Firepit", "Dedicated Naturalist Butler"],
    price: "From $1,650 / night",
    priceNum: 1650,
    img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1600&q=80",
    detail: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900&q=80",
  },
  {
    id: "overwater",
    badge: "LAGOON PAVILION",
    name: "The Azure Overwater Pavilion",
    destination: "Solène Baa Atoll, Maldives",
    desc: "Perched above crystalline waters with glass-bottom salon floor, catamaran overwater lounging nets, and outdoor sunset soaking tub.",
    features: ["Super King Bed", "145 m²", "Direct Lagoon Access", "Glass Floor Vista", "Private Catamaran Net"],
    price: "From $1,850 / night",
    priceNum: 1850,
    img: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1600&q=80",
    detail: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900&q=80",
  },
];

const facilities: { icon: IconType; title: string; body: string }[] = [
  { icon: RiLeafLine, title: "Forest & Botanical Spa", body: "Signature treatments harnessing hand-foraged pine, wild rosemary, and volcanic hot stones." },
  { icon: RiRestaurant2Line, title: "Living Kitchen & Garden", body: "Farm-to-table cuisine, the menu penned anew each morning from the estate harvest." },
  { icon: RiShiningLine, title: "Spring-Fed Heated Pools", body: "Mineral spring infinity pools sculpted from local quarry stone, vanishing into the horizon." },
  { icon: RiPlaneLine, title: "Chauffeured & Heli Transfer", body: "Seamless arrivals via private seaplanes, alpine helicopters, or silent hybrid fleets." },
  { icon: RiWifiLine, title: "Discreet Fibre Connectivity", body: "Ultra-fast optical fibre designed silently so as never to disturb the serene atmosphere." },
  { icon: RiFireLine, title: "Nightly Fire Gathering", body: "Twilight gatherings with cedar woodsmoke, celestial stargazing, and naturalist lore." },
  { icon: RiShirtLine, title: "Gentle Garment Care", body: "Hand-pressed garment preparation and eco-friendly laundering, complimentary for all suites." },
  { icon: RiCompassLine, title: "Resident Naturalist Guide", body: "24/7 private guides for sunrise tracking, botany walks, and off-trail wilderness exploration." },
  { icon: RiMoonClearLine, title: "Calibrated Sleep Rituals", body: "Acoustic insulation, cedar turndown scents, organic weighted linens, and darkness curation." },
];

const experiences = [
  {
    id: "shinrin",
    img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000",
    tag: "FOREST BATHING",
    title: "Dawn Shinrin-yoku Walk",
    duration: "2.5 Hours",
    difficulty: "Gentle",
    desc: "A guided sensory immersion at sunrise through moss-lined groves — scientifically calibrated to lower cortisol by over 40%.",
    details: "Meet our resident botanist at dawn. Walk in meditative silence along dew-laden forest trails, inhale antimicrobial phytoncides from ancient trees, and conclude with warm wild herbal infusion brewed streamside.",
  },
  {
    id: "summit",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1000",
    tag: "ALPINE EXPLORATION",
    title: "Ridge Summit Experience",
    duration: "4 Hours",
    difficulty: "Moderate",
    desc: "Private helicopter flight to a secluded ridge where no road reaches, followed by champagne breakfast above the morning cloud blanket.",
    details: "Soar above glacial valleys and touch down on a pristine mountain plateau. Savor artisanal sourdough, mountain cheeses, and vintage champagne prepared by your private chef atop the world.",
  },
  {
    id: "earth",
    img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1000",
    tag: "RESTORATION & SPA",
    title: "The Earth & Ember Ritual",
    duration: "3 Hours",
    difficulty: "Relaxing",
    desc: "A grounding wellness ceremony utilizing hand-warmed volcanic basalt stone, wild cedar essences, and deep restorative silence.",
    details: "Begins with a warm foot bath of mountain herbs, followed by rhythmic thermal stone massage along energy pathways, a cooling mist of distilled glacier water, and 45 minutes in private relaxation pods.",
  },
];

const testimonials = [
  {
    quote: "We came for three nights and cancelled our flight home. Solène does something to your nervous system that no spa in the city can ever replicate.",
    name: "Isabel Varga",
    loc: "Vienna, Austria",
    stay: "Solène Val d'Hérens",
  },
  {
    quote: "The silence here is architectural. They have built it into the walls and the landscape. My children slept twelve hours every night without being asked to.",
    name: "Tom Ashworth",
    loc: "Edinburgh, Scotland",
    stay: "Solène Arashiyama",
  },
  {
    quote: "I have stayed in over two hundred luxury properties globally. Solène is the only one I describe as genuinely transformative to how I perceive time.",
    name: "Lin Mei",
    loc: "Shanghai, China",
    stay: "Solène Baa Atoll",
  },
];

const offers = [
  {
    code: "STILLNESS",
    img: "https://images.unsplash.com/photo-1518602164578-cd0074062767?w=900",
    badge: "WINTER SOLSTICE",
    title: "The Stillness Retreat",
    desc: "5 nights of pure restoration · Daily botanical breakfast · $400 Spa credit · Guided snowshoe & stargazing walk.",
    price: "From $520 / nt",
    nights: "Min. 5 nights",
  },
  {
    code: "GOLDEN26",
    img: "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=900",
    badge: "SUMMER SOLSTICE",
    title: "The Golden Season",
    desc: "7 nights · Private vineyard meadow dinner · Sunset lagoon canoe · Wildflower masterclass with resident botanist.",
    price: "From $780 / nt",
    nights: "Min. 7 nights",
  },
  {
    code: "PATAGONIA",
    img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=900",
    badge: "NEW SANCTUARY",
    title: "Patagonia Inaugural Chapter",
    desc: "Celebrate our newest wilderness lodge · Inaugural rates · Complimentary suite upgrade & guided fjord expedition.",
    price: "From $1,100 / nt",
    nights: "Min. 3 nights",
  },
];

const footerImgs = [
  { src: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600", name: "Maldives" },
  { src: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600", name: "Kyoto" },
  { src: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=600", name: "Patagonia" },
  { src: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=600", name: "Tuscany" },
  { src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600", name: "Bali" },
];

/* -------------------------------------------------------------------------- */
/*                               SECTION HEADER                               */
/* -------------------------------------------------------------------------- */

function SectionHeader({
  eyebrow,
  title,
  accent,
  watermark,
  description,
  align = "left",
  onDark = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  watermark: string;
  description?: string;
  align?: "left" | "center";
  onDark?: boolean;
}) {
  const isCenter = align === "center";
  const titleColor = onDark ? "#fff" : "var(--color-forest)";
  const descColor = onDark ? "rgba(255,255,255,0.75)" : "var(--color-muted)";
  return (
    <div className={`section-header ${onDark ? "on-dark" : ""} relative`}>
      <div
        aria-hidden
        className="watermark"
        style={isCenter ? { left: "50%", right: "auto", transform: "translateX(-50%)" } : undefined}
      >
        {watermark}
      </div>
      <div className={`relative grid gap-8 lg:gap-14 ${isCenter ? "text-center max-w-3xl mx-auto" : "lg:grid-cols-12 items-end"}`}>
        <div className={isCenter ? "" : "lg:col-span-8"}>
          <div className={`flex items-center gap-4 mb-6 ${isCenter ? "justify-center" : ""}`}>
            <span className="h-px w-12" style={{ background: "var(--color-bronze)" }} />
            <span className="eyebrow" style={{ margin: 0 }}>{eyebrow}</span>
            <span className="h-px w-12 hidden sm:block" style={{ background: "var(--color-bronze)", opacity: isCenter ? 1 : 0 }} />
          </div>
          <h2
            className="font-serif leading-[1.05]"
            style={{
              color: titleColor,
              fontSize: "clamp(34px, 5.4vw, 60px)",
              letterSpacing: "-0.02em",
            }}
          >
            {title}
            {accent && (
              <>
                {" "}
                <em className="italic" style={{ color: "var(--color-bronze)" }}>
                  {accent}
                </em>
              </>
            )}
          </h2>
        </div>
        {description && (
          <div className={isCenter ? "mx-auto max-w-xl" : "lg:col-span-4"}>
            <p className="text-[15px] leading-[1.85]" style={{ color: descColor }}>
              {description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               MAIN COMPONENT                               */
/* -------------------------------------------------------------------------- */

function Index() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Reservation Modal state
  const [reservationOpen, setReservationOpen] = useState(false);
  const [selectedSanctuary, setSelectedSanctuary] = useState("Solène Baa Atoll (Maldives)");
  const [selectedRoom, setSelectedRoom] = useState<string>("canopy");
  const [arrivalDate, setArrivalDate] = useState("2026-09-15");
  const [departureDate, setDepartureDate] = useState("2026-09-20");
  const [guestsCount, setGuestsCount] = useState("2 Adults");
  const [promoCode, setPromoCode] = useState("");

  // Modals state
  const [storyOpen, setStoryOpen] = useState(false);
  const [journalOpen, setJournalOpen] = useState(false);
  const [sustainabilityOpen, setSustainabilityOpen] = useState(false);
  const [careersOpen, setCareersOpen] = useState(false);
  const [membershipOpen, setMembershipOpen] = useState(false);
  const [cookiesOpen, setCookiesOpen] = useState(false);
  const [selectedExperience, setSelectedExperience] = useState<(typeof experiences)[0] | null>(null);

  // Contact Form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    inquiry: "Reservations",
    message: "",
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth scroll handler
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Quick Open Reservation Helper
  const openReservationForRoom = (roomId: string) => {
    setSelectedRoom(roomId);
    setReservationOpen(true);
  };

  const openReservationForDestination = (destName: string) => {
    setSelectedSanctuary(destName);
    setReservationOpen(true);
  };

  const openReservationWithOffer = (offer: (typeof offers)[0]) => {
    setPromoCode(offer.code);
    setReservationOpen(true);
    toast.success(`Special rate applied: ${offer.title} (${offer.code})`);
  };

  // Check Availability Form Submit
  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    if (new Date(departureDate) <= new Date(arrivalDate)) {
      toast.error("Departure date must be after arrival date.");
      return;
    }
    setReservationOpen(true);
    toast.success("Checking availability across Solène sanctuaries...");
  };

  // Handle Contact Form Submit
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim()) {
      toast.error("Please enter your name and email address.");
      return;
    }
    setContactSubmitting(true);
    setTimeout(() => {
      setContactSubmitting(false);
      toast.success(
        `Thank you, ${contactForm.name}. Your enquiry has been received. A Solène Concierge will contact you within 2 hours.`
      );
      setContactForm({
        name: "",
        email: "",
        phone: "",
        inquiry: "Reservations",
        message: "",
      });
    }, 1000);
  };

  // Handle Newsletter Submit
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes("@")) {
      toast.error("Please provide a valid email address.");
      return;
    }
    setNewsletterSubmitting(true);
    setTimeout(() => {
      setNewsletterSubmitting(false);
      toast.success("Welcome to Solène Privileges. Your quarterly sanctuary dispatch will arrive shortly.");
      setNewsletterEmail("");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F4] text-[#1A2238] font-sans antialiased">
      {/* -------------------------------------------------------------------- */}
      {/* NAVBAR                                                               */}
      {/* -------------------------------------------------------------------- */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? "rgba(11,31,58,0.97)" : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(201,169,110,0.25)" : "1px solid transparent",
          boxShadow: scrolled ? "0 10px 30px rgba(0,0,0,0.15)" : "none",
        }}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-4 sm:py-5 flex items-center justify-between gap-4">
          {/* BRAND */}
          <Link to="/" className="flex flex-col leading-none group">
            <span
              className="font-serif font-bold text-[20px] sm:text-[24px] tracking-wider transition-colors"
              style={{ color: "var(--color-bronze)" }}
            >
              SOLÈNE
            </span>
            <span
              className="text-[9px] font-semibold uppercase mt-1 tracking-[0.32em] transition-colors"
              style={{ color: "rgba(255,255,255,0.65)" }}
            >
              Hotels & Resorts
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {[
              { label: "Destinations", id: "destinations" },
              { label: "Sanctuaries", id: "rooms" },
              { label: "Experiences", id: "experiences" },
              { label: "About", id: "about" },
              { label: "Contact", id: "contact" },
            ].map((l) => (
              <a
                key={l.label}
                href={`#${l.id}`}
                onClick={(e) => handleNavClick(e, l.id)}
                className="text-[12px] uppercase font-medium tracking-[0.16em] transition-all hover:text-[#C9A96E]"
                style={{ color: "rgba(255,255,255,0.9)" }}
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setReservationOpen(true)}
              className="btn-bronze !py-[10px] !px-5 sm:!px-7 !text-[11px] uppercase tracking-wider shrink-0 shadow-lg"
            >
              Reserve Stay
            </button>

            {/* MOBILE MENU TOGGLE */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 rounded-full flex items-center justify-center text-white border border-white/20 hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <RiCloseLine size={22} /> : <RiMenuLine size={22} />}
            </button>
          </div>
        </div>

        {/* MOBILE DRAWER */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0B1F3A] border-b border-[#C9A96E]/30 px-6 py-8 animate-in slide-in-from-top duration-300">
            <div className="flex flex-col space-y-5 text-[14px] uppercase tracking-widest text-white/90">
              {[
                { label: "Destinations", id: "destinations" },
                { label: "Sanctuaries & Suites", id: "rooms" },
                { label: "Experiences", id: "experiences" },
                { label: "About Solène", id: "about" },
                { label: "Contact & Concierge", id: "contact" },
              ].map((l) => (
                <a
                  key={l.label}
                  href={`#${l.id}`}
                  onClick={(e) => handleNavClick(e, l.id)}
                  className="py-2 border-b border-white/10 hover:text-[#C9A96E] transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setReservationOpen(true);
                  }}
                  className="btn-bronze w-full text-center"
                >
                  Check Availability & Reserve
                </button>
                <div className="flex justify-around pt-3 text-[11px] text-white/60">
                  <Link to="/privacy" className="hover:text-[#C9A96E]">Privacy Policy</Link>
                  <span>•</span>
                  <Link to="/terms" className="hover:text-[#C9A96E]">Terms of Service</Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* -------------------------------------------------------------------- */}
      {/* HERO                                                                 */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative min-h-[95vh] flex items-center text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1920&q=85"
            alt="Solène alpine forest lodge at dusk"
            className="w-full h-full object-cover scale-105 animate-in fade-in zoom-in-105 duration-1000"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(165deg, rgba(11,31,58,0.92) 0%, rgba(11,31,58,0.65) 55%, rgba(11,31,58,0.35) 100%)",
            }}
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-6 lg:px-10 w-full pt-36 pb-32">
          <div className="eyebrow mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-[#C9A96E]" />
            <span>EST. 1987 · BIOSPHERE SANCTUARIES & BOTANICAL ESTATES</span>
          </div>

          <h1
            className="font-serif text-white font-bold"
            style={{
              fontSize: "clamp(46px, 8vw, 96px)",
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
            }}
          >
            Where the World<br />
            <em className="italic font-normal text-[#C9A96E]">Grows Still</em>
          </h1>

          <p
            className="mt-8 max-w-[560px] text-[17px] sm:text-[19px] font-light leading-relaxed"
            style={{ color: "rgba(255,255,255,0.85)" }}
          >
            Six sanctuary retreats hidden across the earth's rarest landscapes — architected in radical quietude for those who seek restoration beyond ordinary travel.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#destinations"
              onClick={(e) => handleNavClick(e, "destinations")}
              className="btn-bronze !text-[13px] !py-[15px] !px-8"
            >
              Explore Sanctuaries
            </a>
            <button
              onClick={() => setStoryOpen(true)}
              className="btn-ghost !text-[13px] !py-[14px] !px-8 flex items-center gap-3"
            >
              <RiPlayFill size={16} className="text-[#C9A96E]" />
              Watch Our Story
            </button>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* CHECK AVAILABILITY BAR                                               */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative -mt-16 z-20 px-4 sm:px-6 lg:px-10">
        <form
          onSubmit={handleCheckAvailability}
          className="max-w-[1280px] mx-auto bg-white p-6 sm:p-8 lg:p-10 rounded-[18px] shadow-2xl"
          style={{ borderBottom: "4px solid var(--color-bronze)" }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 items-end">
            <div className="lg:col-span-2">
              <label className="field-label flex items-center gap-1.5">
                <RiCompassLine size={14} className="text-[#C9A96E]" /> Sanctuary Destination
              </label>
              <select
                value={selectedSanctuary}
                onChange={(e) => setSelectedSanctuary(e.target.value)}
                className="field-input text-[14px] font-medium"
              >
                {destinations.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name} ({d.location})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="field-label flex items-center gap-1.5">
                <RiCalendarLine size={14} className="text-[#C9A96E]" /> Arrival Date
              </label>
              <input
                type="date"
                value={arrivalDate}
                onChange={(e) => setArrivalDate(e.target.value)}
                className="field-input text-[14px]"
                required
              />
            </div>

            <div>
              <label className="field-label flex items-center gap-1.5">
                <RiCalendarLine size={14} className="text-[#C9A96E]" /> Departure Date
              </label>
              <input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="field-input text-[14px]"
                required
              />
            </div>

            <div>
              <label className="field-label flex items-center gap-1.5">
                <RiUserLine size={14} className="text-[#C9A96E]" /> Guests
              </label>
              <select
                value={guestsCount}
                onChange={(e) => setGuestsCount(e.target.value)}
                className="field-input text-[14px]"
              >
                <option>1 Adult</option>
                <option>2 Adults</option>
                <option>2 Adults · 1 Child</option>
                <option>2 Adults · 2 Children</option>
                <option>Private Villa Buyout (6+)</option>
              </select>
            </div>

            <div>
              <button
                type="submit"
                className="btn-bronze w-full !py-[14px] font-semibold text-center shadow-md"
              >
                Check Availability
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* DESTINATIONS (NEW SECTION)                                           */}
      {/* -------------------------------------------------------------------- */}
      <section id="destinations" className="py-28 lg:py-36 bg-white scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <SectionHeader
            eyebrow="Signature Geography"
            title="Six Sanctuaries Across"
            accent="The Quietest Earth."
            watermark="Horizon"
            description="From Maldivian atolls to Patagonian ice fields, each Solène retreat is situated where civilizational noise dissolves into living nature."
          />

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((dest) => (
              <div
                key={dest.id}
                className="group relative bg-[#FBF9F4] rounded-[22px] overflow-hidden border border-[#0B1F3A]/8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-[280px] overflow-hidden">
                    <img
                      src={dest.img}
                      alt={dest.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#0B1F3A]/85 backdrop-blur-md text-[#C9A96E] text-[10px] font-semibold uppercase tracking-wider">
                      {dest.tag}
                    </div>
                    <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[#0B1F3A] text-[11px] font-medium">
                      {dest.temp}
                    </div>
                  </div>

                  <div className="p-7">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
                      {dest.location}
                    </div>
                    <h3 className="font-serif font-bold text-[24px] text-[#0B1F3A] mt-1">
                      {dest.name}
                    </h3>
                    <p className="mt-3 text-[14px] text-[#6B7280] leading-relaxed">
                      {dest.desc}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {dest.features.map((f) => (
                        <span
                          key={f}
                          className="px-2.5 py-1 rounded-md text-[11px] bg-[#EDE4D3]/60 text-[#1A2238] font-medium"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-7 pt-0 border-t border-[#0B1F3A]/8 mt-6 flex items-center justify-between">
                  <div className="font-serif font-bold text-[17px] text-[#C9A96E]">
                    {dest.price}
                  </div>
                  <button
                    onClick={() => openReservationForDestination(dest.name)}
                    className="btn-outline-bronze !py-2 !px-4 !text-[11px] flex items-center gap-1.5"
                  >
                    Reserve Sanctuary
                    <RiArrowRightLine size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* ABOUT                                                                */}
      {/* -------------------------------------------------------------------- */}
      <section id="about" className="relative py-28 lg:py-36 bg-[#FBF9F4] scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10">
          <SectionHeader
            eyebrow="About — Since 1987"
            title="A quieter kind of"
            accent="luxury, built around nature."
            watermark="Heritage"
            description="Thirty-seven years of refining what it means to rest well — sanctuaries where birdsong replaces alarm clocks, and the horizon is your only agenda."
          />

          <div className="mt-14 flex flex-wrap items-center gap-8 mb-16">
            <div>
              <div className="font-serif text-[42px] font-bold leading-none text-[#0B1F3A]">37</div>
              <div className="text-[11px] uppercase tracking-[0.18em] mt-2 text-[#6B7280]">Years of Serenity</div>
            </div>
            <div className="w-px h-10 bg-[#0B1F3A]/15" />
            <div>
              <div className="font-serif text-[42px] font-bold leading-none text-[#0B1F3A]">6</div>
              <div className="text-[11px] uppercase tracking-[0.18em] mt-2 text-[#6B7280]">Pristine Sanctuaries</div>
            </div>
            <div className="w-px h-10 bg-[#0B1F3A]/15" />
            <div>
              <div className="font-serif text-[42px] font-bold leading-none text-[#0B1F3A]">12</div>
              <div className="text-[11px] uppercase tracking-[0.18em] mt-2 text-[#6B7280]">International Accolades</div>
            </div>
            <div className="w-px h-10 bg-[#0B1F3A]/15" />
            <div>
              <div className="font-serif text-[42px] font-bold leading-none text-[#0B1F3A]">100%</div>
              <div className="text-[11px] uppercase tracking-[0.18em] mt-2 text-[#6B7280]">Carbon-Neutral Estate</div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl group shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1440778303588-435521a205bc?w=1600&q=80"
                  alt="Solène misty forest retreat at dawn"
                  className="w-full h-[460px] md:h-[520px] object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                />
                <button
                  onClick={() => setStoryOpen(true)}
                  className="absolute bottom-6 left-6 flex items-center gap-3 pl-2 pr-5 py-2.5 rounded-full bg-white/95 backdrop-blur-md transition-all hover:bg-white shadow-lg"
                >
                  <span className="w-8 h-8 rounded-full flex items-center justify-center bg-[#0B1F3A] text-white">
                    <RiPlayFill size={14} className="ml-0.5 text-[#C9A96E]" />
                  </span>
                  <span className="text-[12px] font-medium tracking-wide text-[#0B1F3A]">
                    Watch Our Story · 2:14
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <ul className="space-y-2">
                {[
                  ["01", "Sustainable Stewardship", "Zero-net-carbon architecture built using reclaimed stone, local timber, and geothermal heating."],
                  ["02", "Living Botanical Cuisine", "Menus written each morning dictated by permaculture gardens and indigenous foragers."],
                  ["03", "Acoustic Silence & Deep Rest", "Rooms calibrated for neurological calm — triple-glazed acoustic walls and bespoke sleep rituals."],
                ].map(([n, t, d]) => (
                  <li
                    key={t}
                    className="py-5 border-t border-[#0B1F3A]/10 grid grid-cols-[auto_1fr] gap-4 items-start"
                  >
                    <span className="text-[12px] font-semibold text-[#C9A96E] pt-0.5">{n}</span>
                    <div>
                      <h4 className="font-serif text-[20px] font-bold text-[#0B1F3A]">{t}</h4>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-[#6B7280]">{d}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-[#0B1F3A]/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=face"
                    alt="Founder Elena Marlow"
                    className="w-11 h-11 rounded-full object-cover border border-[#C9A96E]"
                  />
                  <div>
                    <div className="text-[13px] font-bold text-[#0B1F3A]">Elena Marlow</div>
                    <div className="text-[11px] text-[#6B7280]">Founder & Resident Naturalist</div>
                  </div>
                </div>
                <button
                  onClick={() => setStoryOpen(true)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0B1F3A] hover:text-[#C9A96E] transition-colors"
                >
                  Read Heritage
                  <RiArrowRightLine size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* THE SOLÈNE WAY (DARK STRIP)                                          */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-28 lg:py-36 bg-[#0B1F3A] text-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <SectionHeader
            eyebrow="The Solène Way"
            title="What Makes a Sanctuary"
            accent="Truly Different."
            watermark="Signature"
            description="Four immutable principles that guide every sanctuary we open — from initial stone carving to evening turndown."
            onDark
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              [RiPlantLine, "Untouched Ecosystems", "Sanctuaries selected purely for ecological rarity — never for proximity to urban centres."],
              [RiMoonClearLine, "Restorative Design", "Every texture, aroma, acoustic cadence, and lighting wavelength calibrated for psychological rest."],
              [RiAwardLine, "Global Accolades", "Condé Nast Gold List, Forbes Five-Star, and World Luxury Hotel Awards — 12 consecutive years."],
              [RiCompassLine, "Indigenous Immersion", "Private expeditions guided by local historians, marine biologists, and heritage naturalists."],
            ].map(([Icon, t, b]) => {
              const IconComp = Icon as IconType;
              return (
                <div
                  key={t as string}
                  className="p-8 text-left rounded-[18px] bg-[#142C4E] border-t-2 border-[#C9A96E] transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="mb-5 text-[#C9A96E]">
                    <IconComp size={28} />
                  </div>
                  <h3 className="font-serif font-bold text-[20px] text-white">{t as string}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/75">{b as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SANCTUARIES & ROOMS                                                  */}
      {/* -------------------------------------------------------------------- */}
      <SanctuariesSection onReserveRoom={openReservationForRoom} />

      {/* -------------------------------------------------------------------- */}
      {/* FACILITIES                                                           */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-28 lg:py-36 bg-white overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <SectionHeader
            eyebrow="Crafted For Comfort"
            title="Every detail considered,"
            accent="nothing left to chance."
            watermark="Amenities"
            description="Amenities conceived not as a mechanical checklist, but as quiet choreography — seamlessly blending into the rhythm of your day."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-2">
            {facilities.map((f, i) => (
              <div
                key={f.title}
                className="group relative flex gap-5 py-7 border-t border-[#0B1F3A]/10 transition-all duration-300 hover:pl-2"
              >
                <div className="flex-shrink-0 flex items-start gap-3">
                  <span className="font-serif italic text-[12px] pt-1 text-[#C9A96E]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="w-11 h-11 rounded-full flex items-center justify-center bg-[#F5EFE4] border border-[#C9A96E]/30 text-[#C9A96E] transition-all duration-300 group-hover:scale-110">
                    <f.icon size={18} />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-serif font-bold text-[18px] text-[#0B1F3A]">{f.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#6B7280]">{f.body}</p>
                  <span className="block mt-3 h-px w-0 bg-[#C9A96E] transition-all duration-500 group-hover:w-12" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* EXPERIENCES                                                          */}
      {/* -------------------------------------------------------------------- */}
      <section id="experiences" className="py-28 lg:py-36 bg-[#0B1F3A] text-white scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <SectionHeader
            eyebrow="Beyond The Room"
            title="Experiences That"
            accent="Become Part of You."
            watermark="Journeys"
            description="Curated with local naturalists and cultural historians — intimate moments that linger long after checkout."
            onDark
          />

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {experiences.map((e) => (
              <div
                key={e.title}
                onClick={() => setSelectedExperience(e)}
                className="relative h-[480px] overflow-hidden rounded-[20px] group cursor-pointer shadow-xl"
              >
                <img
                  src={e.img}
                  alt={e.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/45 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#C9A96E]">
                    <span>{e.tag}</span>
                    <span className="text-white/60">{e.duration}</span>
                  </div>
                  <h3 className="font-serif font-bold mt-2 text-white text-[26px] leading-tight group-hover:text-[#C9A96E] transition-colors">
                    {e.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/80 line-clamp-2">
                    {e.desc}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-[12px] font-medium text-[#C9A96E]">
                    <span>View Itinerary</span>
                    <RiArrowRightLine size={14} className="transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <button
              onClick={() => setSelectedExperience(experiences[0])}
              className="btn-ghost !py-3 !px-8"
            >
              Browse All Experiences →
            </button>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* TESTIMONIALS                                                         */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-28 lg:py-36 bg-[#F5EFE4]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <SectionHeader
            eyebrow="In Their Own Words"
            title="What Guests"
            accent="Quietly Say."
            watermark="Voices"
            description="From international travel editors to returning sanctuary patrons — the sentiment that continually repeats."
          />

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white p-8 rounded-[20px] border border-[#EDE4D3] border-t-4 border-t-[#C9A96E] shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-[#C9A96E]">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <RiStarFill key={n} size={15} />
                    ))}
                  </div>
                  <p className="font-serif italic text-[18px] mt-6 leading-relaxed text-[#1A2238]">
                    "{t.quote}"
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-[#EDE4D3] flex items-center justify-between">
                  <div>
                    <div className="text-[12px] font-bold uppercase tracking-wider text-[#0B1F3A]">
                      {t.name}
                    </div>
                    <div className="text-[12px] text-[#6B7280]">{t.loc}</div>
                  </div>
                  <span className="text-[11px] px-2.5 py-1 rounded bg-[#F5EFE4] text-[#0B1F3A] font-medium">
                    {t.stay}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* SEASONAL OFFERS                                                      */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-28 lg:py-36 bg-white">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <SectionHeader
            eyebrow="Seasonal Chapters"
            title="Rare Openings for"
            accent="Discerning Travellers."
            watermark="Offers"
            description="A handful of limited-release itineraries, quietly curated for those who journey unencumbered by crowds."
          />

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {offers.map((o) => (
              <div
                key={o.title}
                className="overflow-hidden rounded-[20px] bg-white border border-[#EDE4D3] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-[250px] overflow-hidden">
                    <img src={o.img} alt={o.title} className="w-full h-full object-cover" />
                    <span className="absolute top-4 left-4 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider bg-[#0B1F3A] text-[#C9A96E] rounded-md">
                      {o.badge}
                    </span>
                    <span className="absolute bottom-4 right-4 px-2.5 py-1 text-[11px] bg-white/90 rounded-md text-[#0B1F3A] font-medium">
                      {o.nights}
                    </span>
                  </div>

                  <div className="p-7">
                    <h3 className="font-serif font-bold text-[22px] text-[#0B1F3A]">{o.title}</h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-[#6B7280]">{o.desc}</p>
                  </div>
                </div>

                <div className="p-7 pt-4 border-t border-[#EDE4D3] flex items-center justify-between">
                  <div className="font-serif font-bold text-[19px] text-[#C9A96E]">{o.price}</div>
                  <button
                    onClick={() => openReservationWithOffer(o)}
                    className="btn-outline-bronze !py-2.5 !px-5 !text-[11px] font-medium"
                  >
                    Claim Offer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* CONTACT / CONCIERGE                                                  */}
      {/* -------------------------------------------------------------------- */}
      <section id="contact" className="py-28 lg:py-36 bg-[#F5EFE4] scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <SectionHeader
            eyebrow="Reach Us"
            title="We Are Always"
            accent="Listening."
            watermark="Concierge"
            description="Speak directly with a sanctuary concierge — available around the clock, in whatever timezone you reside."
          />

          <div className="mt-16 grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="p-8 rounded-[20px] bg-white border border-[#EDE4D3] shadow-sm space-y-6 text-[15px]">
                <div>
                  <span className="field-label">Global Headquarters</span>
                  <div className="font-medium text-[#0B1F3A] leading-relaxed">
                    Solène House, 4 Sanctuary Lane,<br />
                    Mayfair, London W1K 2QR, United Kingdom
                  </div>
                </div>

                <div>
                  <span className="field-label">Concierge Email</span>
                  <a href="mailto:stays@solenehotels.com" className="font-medium text-[#C9A96E] hover:underline">
                    stays@solenehotels.com
                  </a>
                </div>
                <div>
                  <span className="field-label">Availability Desk</span>
                  <div className="text-[14px] text-[#6B7280]">
                    24 Hours Daily · Multilingual Concierge
                  </div>
                </div>
                <div className="pt-2 flex gap-4 text-[#C9A96E]">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-full border border-[#C9A96E]/30 flex items-center justify-center hover:bg-[#C9A96E] hover:text-[#0B1F3A] transition-colors"
                  >
                    <RiInstagramLine size={18} />
                  </a>
                  <a
                    href="https://pinterest.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Pinterest"
                    className="w-10 h-10 rounded-full border border-[#C9A96E]/30 flex items-center justify-center hover:bg-[#C9A96E] hover:text-[#0B1F3A] transition-colors"
                  >
                    <RiPinterestLine size={18} />
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-full border border-[#C9A96E]/30 flex items-center justify-center hover:bg-[#C9A96E] hover:text-[#0B1F3A] transition-colors"
                  >
                    <RiLinkedinLine size={18} />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="bg-white p-8 sm:p-10 rounded-[20px] border border-[#EDE4D3] shadow-md border-t-4 border-t-[#C9A96E]"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="field-label">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Lord / Lady / Dr. / Mr."
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="field-input"
                    />
                  </div>
                  <div>
                    <label className="field-label">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="concierge@example.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="field-input"
                    />
                  </div>
                  <div>
                    <label className="field-label">Direct Telephone</label>
                    <input
                      type="tel"
                      placeholder="+44 7..."
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="field-input"
                    />
                  </div>
                  <div>
                    <label className="field-label">Inquiry Discipline</label>
                    <select
                      value={contactForm.inquiry}
                      onChange={(e) => setContactForm({ ...contactForm, inquiry: e.target.value })}
                      className="field-input"
                    >
                      <option>Reservations & Stays</option>
                      <option>Private Estate Buyout</option>
                      <option>Wellness & Forest Spa</option>
                      <option>Bespoke Journey Curation</option>
                      <option>Press & Media Relations</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="field-label">Bespoke Inquiry Details *</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Kindly inform us of desired sanctuary destinations, arrival dates, or special dietary and sleep preferences..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="field-input"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="btn-bronze w-full mt-7 text-center disabled:opacity-50"
                >
                  {contactSubmitting ? "Dispatching to Concierge..." : "Dispatch Inquiry to Concierge"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------------- */}
      {/* FOOTER                                                               */}
      {/* -------------------------------------------------------------------- */}
      <footer className="bg-[#0B1F3A] text-white">
        {/* DESTINATION STRIP */}
        <div className="grid grid-cols-2 md:grid-cols-5">
          {footerImgs.map((f) => (
            <div
              key={f.name}
              onClick={() => openReservationForDestination(f.name)}
              className="relative h-[220px] overflow-hidden group cursor-pointer"
            >
              <img
                src={f.src}
                alt={f.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end p-5 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/40 to-transparent">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#C9A96E]">
                    Sanctuary
                  </div>
                  <div className="font-serif text-white text-[20px]">{f.name}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* MAIN FOOTER */}
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-12 gap-10">
          {/* BRAND COLUMN */}
          <div className="md:col-span-4">
            <Link to="/" className="flex flex-col leading-none">
              <span className="font-serif font-bold text-[28px] text-[#C9A96E]">SOLÈNE</span>
              <span className="text-[10px] font-semibold uppercase mt-1 tracking-[0.32em] text-white/60">
                Hotels & Resorts
              </span>
            </Link>
            <p className="mt-6 text-[14px] leading-relaxed font-light text-white/75 max-w-sm">
              Sanctuaries sculpted in harmony with untouched landscapes — crafted for deep restoration and enduring peace since 1987.
            </p>

            {/* NEWSLETTER */}
            <div className="mt-8">
              <label className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C9A96E] block mb-2">
                The Solène Gazette
              </label>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-white/10 border border-white/20 rounded-full px-4 py-2 text-[13px] text-white placeholder-white/40 focus:outline-none focus:border-[#C9A96E] flex-1"
                />
                <button
                  type="submit"
                  disabled={newsletterSubmitting}
                  className="px-5 py-2 rounded-full bg-[#C9A96E] text-[#0B1F3A] text-[12px] font-semibold hover:bg-white transition-colors"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* DISCOVER */}
          <div className="md:col-span-2 md:col-start-6">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E]">
              Discover
            </div>
            <ul className="mt-5 space-y-3 text-[14px] font-light text-white/80">
              <li>
                <a
                  href="#destinations"
                  onClick={(e) => handleNavClick(e, "destinations")}
                  className="hover:text-[#C9A96E] transition-colors"
                >
                  Destinations
                </a>
              </li>
              <li>
                <a
                  href="#rooms"
                  onClick={(e) => handleNavClick(e, "rooms")}
                  className="hover:text-[#C9A96E] transition-colors"
                >
                  Sanctuaries
                </a>
              </li>
              <li>
                <a
                  href="#experiences"
                  onClick={(e) => handleNavClick(e, "experiences")}
                  className="hover:text-[#C9A96E] transition-colors"
                >
                  Experiences
                </a>
              </li>
              <li>
                <button
                  onClick={() => setJournalOpen(true)}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  The Journal
                </button>
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div className="md:col-span-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E]">
              Company
            </div>
            <ul className="mt-5 space-y-3 text-[14px] font-light text-white/80">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleNavClick(e, "about")}
                  className="hover:text-[#C9A96E] transition-colors"
                >
                  About Heritage
                </a>
              </li>
              <li>
                <button
                  onClick={() => setSustainabilityOpen(true)}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  Sustainability Charter
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCareersOpen(true)}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  Sanctuary Careers
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    toast.info("Solène Press Kit (2026 Edition) dispatched to downloads.");
                  }}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  Press & Media Kit
                </button>
              </li>
            </ul>
          </div>

          {/* CONNECT */}
          <div className="md:col-span-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E]">
              Connect
            </div>
            <ul className="mt-5 space-y-3 text-[14px] font-light text-white/80">
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "contact")}
                  className="hover:text-[#C9A96E] transition-colors"
                >
                  24/7 Concierge Desk
                </a>
              </li>
              <li>
                <button
                  onClick={() => setMembershipOpen(true)}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  The Solène Circle Membership
                </button>
              </li>
              <li>
                <button
                  onClick={() => setReservationOpen(true)}
                  className="hover:text-[#C9A96E] transition-colors text-left"
                >
                  Instant Reservation
                </button>
              </li>
              <li>
                <a
                  href="mailto:stays@solenehotels.com"
                  className="hover:text-[#C9A96E] transition-colors"
                >
                  stays@solenehotels.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT & LEGAL */}
        <div className="border-t border-[#C9A96E]/20">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-7 flex flex-wrap items-center justify-between gap-4 text-[12px] text-white/60">
            <div>
              © {new Date().getFullYear()} SOLÈNE Hotels & Resorts S.A. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="hover:text-[#C9A96E] transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-[#C9A96E] transition-colors">
                Terms of Service
              </Link>

            </div>
          </div>
        </div>
      </footer>

      {/* -------------------------------------------------------------------- */}
      {/* INTERACTIVE MODALS                                                   */}
      {/* -------------------------------------------------------------------- */}

      {/* 1. RESERVATION & CHECKOUT MODAL */}
      {reservationOpen && (
        <ReservationModal
          onClose={() => setReservationOpen(false)}
          defaultSanctuary={selectedSanctuary}
          defaultRoomId={selectedRoom}
          defaultArrival={arrivalDate}
          defaultDeparture={departureDate}
          defaultGuests={guestsCount}
          promoCode={promoCode}
        />
      )}

      {/* 2. STORY / VIDEO MODAL */}
      {storyOpen && <StoryModal onClose={() => setStoryOpen(false)} />}

      {/* 3. THE JOURNAL MODAL */}
      {journalOpen && <JournalModal onClose={() => setJournalOpen(false)} />}

      {/* 4. SUSTAINABILITY CHARTER MODAL */}
      {sustainabilityOpen && <SustainabilityModal onClose={() => setSustainabilityOpen(false)} />}

      {/* 5. CAREERS MODAL */}
      {careersOpen && <CareersModal onClose={() => setCareersOpen(false)} />}

      {/* 6. MEMBERSHIP MODAL */}
      {membershipOpen && <MembershipModal onClose={() => setMembershipOpen(false)} />}

      {/* 7. COOKIE PREFERENCES MODAL */}
      {cookiesOpen && <CookiesModal onClose={() => setCookiesOpen(false)} />}

      {/* 8. EXPERIENCE DETAIL MODAL */}
      {selectedExperience && (
        <ExperienceDetailModal
          experience={selectedExperience}
          onClose={() => setSelectedExperience(null)}
          onBook={() => {
            setSelectedExperience(null);
            setReservationOpen(true);
          }}
        />
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                         SANCTUARIES INTERACTIVE SECTION                    */
/* -------------------------------------------------------------------------- */

function SanctuariesSection({ onReserveRoom }: { onReserveRoom: (roomId: string) => void }) {
  const [active, setActive] = useState(0);
  const r = rooms[active];

  return (
    <section id="rooms" className="py-28 lg:py-36 relative overflow-hidden bg-[#F5EFE4] scroll-mt-20">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 relative">
        <div className="mb-14">
          <SectionHeader
            eyebrow="Our Sanctuaries"
            title="Spaces That Listen"
            accent="Before You Speak."
            watermark="Sanctuary"
            description="Four suites and private villas — each shaped by the land it stands upon. Select a sanctuary to step inside."
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          {/* ROOMS LIST */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="flex flex-col">
              {rooms.map((room, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={room.name}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group text-left py-6 sm:py-7 flex items-start gap-5 transition-all duration-500 border-b border-[#0B1F3A]/10"
                    style={{ borderTop: i === 0 ? "1px solid rgba(11,31,58,0.12)" : undefined }}
                  >
                    <div
                      className="font-serif italic text-[20px] transition-colors duration-500 pt-1"
                      style={{ color: isActive ? "var(--color-bronze)" : "rgba(11,31,58,0.35)" }}
                    >
                      0{i + 1}
                    </div>
                    <div className="flex-1">
                      <div
                        className="text-[10px] font-semibold uppercase tracking-[0.22em] mb-1.5"
                        style={{ color: isActive ? "var(--color-bronze)" : "var(--color-muted)" }}
                      >
                        {room.badge}
                      </div>
                      <div
                        className="font-serif text-[24px] lg:text-[28px] leading-tight transition-all duration-500 font-bold"
                        style={{
                          color: isActive ? "var(--color-forest)" : "rgba(11,31,58,0.55)",
                          transform: isActive ? "translateX(6px)" : "translateX(0)",
                        }}
                      >
                        {room.name}
                      </div>
                      <div className="text-[12px] text-[#6B7280] mt-1">{room.destination}</div>
                    </div>
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-all duration-500"
                      style={{
                        background: isActive ? "var(--color-forest)" : "transparent",
                        color: isActive ? "var(--color-bronze)" : "rgba(11,31,58,0.35)",
                        border: isActive ? "1px solid var(--color-forest)" : "1px solid rgba(11,31,58,0.18)",
                        transform: isActive ? "rotate(0deg)" : "rotate(-45deg)",
                      }}
                    >
                      <RiArrowRightLine size={18} />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-10 flex items-center gap-4 flex-wrap">
              <button
                onClick={() => onReserveRoom(r.id)}
                className="btn-bronze !text-[13px] !py-[14px] !px-7 shadow-md"
              >
                Reserve {r.name}
              </button>
              <button
                onClick={() => {
                  toast.info(
                    `${r.name} features: ${r.features.join(" • ")}`
                  );
                }}
                className="btn-outline-bronze !text-[13px] !py-[13px] !px-6"
              >
                Suite Specifications →
              </button>
            </div>
          </div>

          {/* ROOM PREVIEW IMAGE */}
          <div className="lg:col-span-7">
            <div className="relative">
              <div
                className="overflow-hidden rounded-[24px] relative shadow-2xl"
                style={{ minHeight: "440px" }}
              >
                <img
                  key={r.img}
                  src={r.img}
                  alt={r.name}
                  className="w-full h-[480px] sm:h-[560px] object-cover transition-all duration-700"
                />
                <div className="absolute top-6 left-6 px-4 py-2 rounded-full backdrop-blur-md bg-white/90 shadow-md flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#C9A96E] animate-ping" />
                  <span className="text-[12px] font-bold uppercase tracking-wider text-[#0B1F3A]">
                    {r.price}
                  </span>
                </div>
              </div>

              {/* INSET DETAIL */}
              <div
                className="hidden md:block absolute -bottom-10 -left-8 w-[220px] rounded-[18px] overflow-hidden border-4 border-[#F5EFE4] shadow-xl"
              >
                <img key={r.detail} src={r.detail} alt="Room detail" className="w-full h-[150px] object-cover" />
              </div>

              {/* FLOATING DESCRIPTION */}
              <div
                className="mt-6 lg:mt-0 lg:absolute lg:-bottom-8 lg:right-4 max-w-sm p-6 sm:p-7 rounded-[18px] bg-[#0B1F3A] text-white shadow-2xl border border-[#C9A96E]/20"
              >
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] mb-2 text-[#C9A96E]">
                  Inside {r.name}
                </div>
                <p className="text-[14px] leading-relaxed font-light text-[#EDE4D3]">
                  {r.desc}
                </p>
                <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-2">
                  {r.features.slice(0, 3).map((f) => (
                    <span key={f} className="text-[11px] text-[#C9A96E]">
                      ✓ {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                               RESERVATION MODAL                            */
/* -------------------------------------------------------------------------- */

function ReservationModal({
  onClose,
  defaultSanctuary,
  defaultRoomId,
  defaultArrival,
  defaultDeparture,
  defaultGuests,
  promoCode: initialPromo,
}: {
  onClose: () => void;
  defaultSanctuary: string;
  defaultRoomId: string;
  defaultArrival: string;
  defaultDeparture: string;
  defaultGuests: string;
  promoCode?: string;
}) {
  const [sanctuary, setSanctuary] = useState(defaultSanctuary);
  const [roomId, setRoomId] = useState(defaultRoomId);
  const [arrival, setArrival] = useState(defaultArrival);
  const [departure, setDeparture] = useState(defaultDeparture);
  const [guests, setGuests] = useState(defaultGuests);
  const [promo, setPromo] = useState(initialPromo || "");
  const [step, setStep] = useState<"details" | "confirmation">("details");

  // Guest Details
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [notes, setNotes] = useState("");

  const activeRoom = useMemo(() => {
    return rooms.find((r) => r.id === roomId) || rooms[0];
  }, [roomId]);

  // Night calculation
  const nights = useMemo(() => {
    const a = new Date(arrival);
    const d = new Date(departure);
    const diff = Math.ceil((d.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [arrival, departure]);

  const discountPercent = promo.trim().toUpperCase() === "STILLNESS" ? 15 : promo.trim().toUpperCase() === "PATAGONIA" ? 20 : promo ? 10 : 0;
  const subtotal = activeRoom.priceNum * nights;
  const discount = Math.round((subtotal * discountPercent) / 100);
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal - discount + taxes;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !guestEmail) {
      toast.error("Please enter your name and email.");
      return;
    }
    setStep("confirmation");
    toast.success("Reservation confirmed! Reference #SOL-" + Math.floor(100000 + Math.random() * 900000));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
      <div
        className="relative bg-[#FBF9F4] text-[#1A2238] w-full max-w-3xl rounded-[24px] shadow-2xl border border-[#C9A96E]/30 overflow-hidden my-auto flex flex-col"
        style={{ maxHeight: "90vh" }}
      >
        {/* MODAL HEADER */}
        <div className="bg-[#0B1F3A] text-white p-6 sm:p-8 flex items-center justify-between border-b border-[#C9A96E]/20 shrink-0">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C9A96E]">
              Bespoke Sanctuary Booking
            </span>
            <h3 className="font-serif font-bold text-[24px] sm:text-[28px] text-white">
              {step === "details" ? "Reserve Your Stay at Solène" : "Reservation Guaranteed"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          >
            <RiCloseLine size={20} />
          </button>
        </div>

        {step === "details" ? (
          <form onSubmit={handleConfirm} className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="field-label">Sanctuary Location</label>
                <select
                  value={sanctuary}
                  onChange={(e) => setSanctuary(e.target.value)}
                  className="field-input text-[14px]"
                >
                  {destinations.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name} ({d.location})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="field-label">Suite / Villa Accommodation</label>
                <select
                  value={roomId}
                  onChange={(e) => setRoomId(e.target.value)}
                  className="field-input text-[14px]"
                >
                  {rooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — {r.price}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="field-label">Arrival Date</label>
                <input
                  type="date"
                  required
                  value={arrival}
                  onChange={(e) => setArrival(e.target.value)}
                  className="field-input text-[14px]"
                />
              </div>

              <div>
                <label className="field-label">Departure Date</label>
                <input
                  type="date"
                  required
                  value={departure}
                  onChange={(e) => setDeparture(e.target.value)}
                  className="field-input text-[14px]"
                />
              </div>

              <div>
                <label className="field-label">Guest Count</label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="field-input text-[14px]"
                >
                  <option>1 Adult</option>
                  <option>2 Adults</option>
                  <option>2 Adults · 1 Child</option>
                  <option>2 Adults · 2 Children</option>
                  <option>Private Villa Buyout (6+)</option>
                </select>
              </div>

              <div>
                <label className="field-label">Promo / Invitation Code</label>
                <input
                  type="text"
                  placeholder="e.g. STILLNESS, GOLDEN26"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  className="field-input text-[14px] uppercase"
                />
              </div>
            </div>

            {/* GUEST INFO */}
            <div className="pt-4 border-t border-[#0B1F3A]/10">
              <h4 className="font-serif font-bold text-[18px] text-[#0B1F3A] mb-3">
                Lead Guest Contact
              </h4>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="field-label">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Guest Name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="field-input text-[14px]"
                  />
                </div>
                <div>
                  <label className="field-label">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="concierge@example.com"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="field-input text-[14px]"
                  />
                </div>
                <div>
                  <label className="field-label">Phone</label>
                  <input
                    type="tel"
                    placeholder="+44 ..."
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    className="field-input text-[14px]"
                  />
                </div>
                <div className="sm:col-span-3">
                  <label className="field-label">Dietary or Sleep Notes</label>
                  <input
                    type="text"
                    placeholder="Hypoallergenic pillows, private seaplane transfer, organic dining..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="field-input text-[14px]"
                  />
                </div>
              </div>
            </div>

            {/* PRICE BREAKDOWN */}
            <div className="p-5 rounded-2xl bg-white border border-[#0B1F3A]/10 space-y-2 text-[14px]">
              <div className="flex justify-between text-[#6B7280]">
                <span>
                  {activeRoom.name} ({nights} {nights === 1 ? "night" : "nights"} × ${activeRoom.priceNum})
                </span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#C9A96E] font-medium">
                  <span>Special Privileges Discount ({discountPercent}%)</span>
                  <span>-${discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B7280]">
                <span>Conservation & Tourism Taxes (12%)</span>
                <span>${taxes.toLocaleString()}</span>
              </div>
              <div className="pt-2 border-t border-[#0B1F3A]/10 flex justify-between font-serif font-bold text-[20px] text-[#0B1F3A]">
                <span>Estimated Total</span>
                <span className="text-[#C9A96E]">${total.toLocaleString()} USD</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="btn-outline-bronze !py-3 !px-6 text-[13px]"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-bronze !py-3.5 !px-8 text-[13px] font-semibold"
              >
                Confirm & Request Reservation
              </button>
            </div>
          </form>
        ) : (
          /* CONFIRMATION SCREEN */
          <div className="p-8 sm:p-12 text-center space-y-6 overflow-y-auto flex-1">
            <div className="w-16 h-16 rounded-full bg-[#0B1F3A] text-[#C9A96E] mx-auto flex items-center justify-center border-2 border-[#C9A96E]">
              <RiCheckLine size={32} />
            </div>

            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C9A96E]">
                Booking Reference: #SOL-894218
              </span>
              <h3 className="font-serif font-bold text-[32px] text-[#0B1F3A] mt-1">
                Your Sanctuary Awaits
              </h3>
              <p className="mt-3 text-[15px] text-[#6B7280] max-w-md mx-auto leading-relaxed">
                Thank you, {guestName}. We have secured your reservation for {activeRoom.name} at {sanctuary} for {nights} nights ({arrival} to {departure}).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#0B1F3A]/10 max-w-md mx-auto text-left text-[14px] space-y-2">
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Guest:</span>
                <span className="font-semibold">{guestName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Sanctuary:</span>
                <span className="font-semibold">{sanctuary}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Accommodation:</span>
                <span className="font-semibold">{activeRoom.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">Party Size:</span>
                <span className="font-semibold">{guests}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#0B1F3A]/10">
                <span className="text-[#6B7280]">Total Guaranteed:</span>
                <span className="font-bold text-[#C9A96E]">${total.toLocaleString()} USD</span>
              </div>
            </div>

            <div className="text-[13px] text-[#6B7280]">
              A complete itinerary and arrival transfer coordination pack has been dispatched to{" "}
              <strong>{guestEmail}</strong>.
            </div>

            <button onClick={onClose} className="btn-bronze !py-3 !px-8">
              Return to Sanctuary Overview
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               STORY MODAL                                  */
/* -------------------------------------------------------------------------- */

function StoryModal({ onClose }: { onClose: () => void }) {
  const [muted, setMuted] = useState(true);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div
        className="relative bg-[#0B1F3A] text-white w-full max-w-3xl rounded-[24px] overflow-hidden shadow-2xl border border-[#C9A96E]/30 my-auto flex flex-col"
        style={{ maxHeight: "90vh" }}
      >
        <div className="p-6 flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C9A96E] animate-pulse" />
            <h3 className="font-serif font-bold text-[22px] text-white">The Solène Story · 1987–Present</h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10"
          >
            <RiCloseLine size={20} />
          </button>
        </div>

        <div className="relative h-[340px] sm:h-[400px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1440778303588-435521a205bc?w=1600&q=80"
            alt="Solène Heritage"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/40 to-transparent flex flex-col justify-end p-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C9A96E]">
              A Philosophy of Radical Calm
            </span>
            <p className="font-serif italic text-[22px] sm:text-[26px] mt-2 text-white max-w-xl">
              "We do not build upon nature. We surrender to its rhythm, shaping walls only where the wind demands shelter."
            </p>
            <span className="text-[12px] text-white/70 mt-2">— Elena Marlow, Founder</span>
          </div>

          <button
            onClick={() => setMuted(!muted)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/70"
            aria-label="Toggle ambient audio"
          >
            {muted ? <RiVolumeMuteLine size={18} /> : <RiVolumeUpLine size={18} />}
          </button>
        </div>

        <div className="p-8 text-[14px] leading-relaxed text-white/80 space-y-4 overflow-y-auto flex-1">
          <p>
            Founded along the mist-shrouded valleys of the Swiss Alps in 1987, SOLÈNE began as a quiet counter-movement to high-density commercial hospitality. Our sanctuaries celebrate architectural silence, hand-hewn local stone, and wild landscapes that allow the human nervous system to settle.
          </p>
          <div className="pt-4 border-t border-white/10 flex justify-end">
            <button onClick={onClose} className="btn-bronze !py-2.5 !px-6 text-[12px]">
              Close Video
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               JOURNAL MODAL                                */
/* -------------------------------------------------------------------------- */

function JournalModal({ onClose }: { onClose: () => void }) {
  const articles = [
    {
      title: "The Architecture of Silence",
      category: "Design Philosophy",
      date: "August 2026",
      desc: "How triple-glazed stone walls, natural moss acoustics, and circadian cedar aromas induce restorative REM sleep.",
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600",
    },
    {
      title: "The Living Botanical Kitchen of Kyoto",
      category: "Gastronomy",
      date: "July 2026",
      desc: "Inside our 400-year-old tea garden: morning radish foraging, hand-turned miso, and mountain spring broth.",
      img: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600",
    },
    {
      title: "Reclaiming the Night Sky in Patagonia",
      category: "Stargazing",
      date: "June 2026",
      desc: "Observing zero-light-pollution Magellanic clouds with our resident astrophysicist at 51 degrees south.",
      img: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=600",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div
        className="relative bg-white text-[#1A2238] w-full max-w-4xl rounded-[24px] overflow-hidden shadow-2xl my-auto flex flex-col"
        style={{ maxHeight: "90vh" }}
      >
        <div className="bg-[#0B1F3A] text-white p-6 sm:p-8 flex items-center justify-between shrink-0">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C9A96E]">
              The Solène Journal · Autumn Dispatch
            </span>
            <h3 className="font-serif font-bold text-[26px] text-white">Chronicles of Stillness</h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10"
          >
            <RiCloseLine size={20} />
          </button>
        </div>

        <div className="p-6 sm:p-8 grid md:grid-cols-3 gap-6 overflow-y-auto flex-1">
          {articles.map((art) => (
            <div
              key={art.title}
              className="rounded-xl overflow-hidden border border-[#0B1F3A]/10 group flex flex-col justify-between"
            >
              <div>
                <img src={art.img} alt={art.title} className="w-full h-44 object-cover" />
                <div className="p-5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#C9A96E]">
                    {art.category} · {art.date}
                  </div>
                  <h4 className="font-serif font-bold text-[18px] text-[#0B1F3A] mt-1 group-hover:text-[#C9A96E] transition-colors">
                    {art.title}
                  </h4>
                  <p className="text-[13px] text-[#6B7280] mt-2 leading-relaxed">{art.desc}</p>
                </div>
              </div>
              <div className="p-5 pt-0">
                <button
                  onClick={() => toast.info(`Dispatch "${art.title}" opened.`)}
                  className="text-[12px] font-medium text-[#0B1F3A] hover:text-[#C9A96E] flex items-center gap-1"
                >
                  Read Dispatch →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                        SUSTAINABILITY CHARTER MODAL                        */
/* -------------------------------------------------------------------------- */

function SustainabilityModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div
        className="relative bg-white text-[#1A2238] w-full max-w-2xl rounded-[24px] overflow-hidden shadow-2xl p-8 border border-[#C9A96E]/30 space-y-6 my-auto flex flex-col"
        style={{ maxHeight: "90vh" }}
      >
        <div className="flex items-center justify-between border-b border-[#0B1F3A]/10 pb-4 shrink-0">
          <div className="flex items-center gap-2 text-[#0B1F3A]">
            <RiPlantLine size={24} className="text-[#C9A96E]" />
            <h3 className="font-serif font-bold text-[24px]">Solène Ecological Charter</h3>
          </div>
          <button onClick={onClose} className="text-[#6B7280] hover:text-[#0B1F3A]">
            <RiCloseLine size={22} />
          </button>
        </div>

        <div className="space-y-4 text-[14px] leading-relaxed text-[#1A2238]/80 overflow-y-auto flex-1">
          <div className="p-4 rounded-xl bg-[#F5EFE4]">
            <h4 className="font-serif font-bold text-[16px] text-[#0B1F3A]">100% Carbon Neutral Operations</h4>
            <p className="mt-1 text-[13px] text-[#6B7280]">
              Every watt of energy powering our six retreats is generated on-site via solar pergolas, alpine micro-hydro, and geothermal heat pumps.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F5EFE4]">
            <h4 className="font-serif font-bold text-[16px] text-[#0B1F3A]">Zero Single-Use Plastics Guarantee</h4>
            <p className="mt-1 text-[13px] text-[#6B7280]">
              Since 2012, all guest amenities, water decanters, and botanical tinctures are packaged exclusively in hand-blown glass, copper, and clay.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#F5EFE4]">
            <h4 className="font-serif font-bold text-[16px] text-[#0B1F3A]">1.5% Land Stewardship Endowment</h4>
            <p className="mt-1 text-[13px] text-[#6B7280]">
              1.5% of every stay revenue is directed irrevocably into local wildlife reforestation, coral reef rehabilitation, and native botanical reserves.
            </p>
          </div>
        </div>

        <div className="flex justify-end shrink-0">
          <button onClick={onClose} className="btn-bronze !py-2.5 !px-6 text-[12px]">
            Acknowledge Charter
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               CAREERS MODAL                                */
/* -------------------------------------------------------------------------- */

function CareersModal({ onClose }: { onClose: () => void }) {
  const jobs = [
    { title: "Resident Botanist & Guide", location: "Solène Val d'Hérens (Swiss Alps)", type: "Full Time" },
    { title: "Pastry Chef de Partie — Living Cuisine", location: "Solène Arashiyama (Kyoto)", type: "Seasonal" },
    { title: "Lead Sommelier & Cellar Custodian", location: "Solène Val d'Orcia (Tuscany)", type: "Full Time" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div
        className="relative bg-white text-[#1A2238] w-full max-w-2xl rounded-[24px] overflow-hidden shadow-2xl p-8 border border-[#C9A96E]/30 space-y-6 my-auto flex flex-col"
        style={{ maxHeight: "90vh" }}
      >
        <div className="flex items-center justify-between border-b border-[#0B1F3A]/10 pb-4 shrink-0">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C9A96E]">Artisans in Silence</span>
            <h3 className="font-serif font-bold text-[24px] text-[#0B1F3A]">Careers at Solène Sanctuaries</h3>
          </div>
          <button onClick={onClose} className="text-[#6B7280] hover:text-[#0B1F3A]">
            <RiCloseLine size={22} />
          </button>
        </div>

        <div className="space-y-3 overflow-y-auto flex-1">
          {jobs.map((j) => (
            <div
              key={j.title}
              className="p-4 rounded-xl bg-[#FBF9F4] border border-[#0B1F3A]/10 flex items-center justify-between"
            >
              <div>
                <h4 className="font-serif font-bold text-[16px] text-[#0B1F3A]">{j.title}</h4>
                <div className="text-[12px] text-[#6B7280]">{j.location} • {j.type}</div>
              </div>
              <button
                onClick={() => toast.success(`Application portal for "${j.title}" initialized.`)}
                className="btn-outline-bronze !py-1.5 !px-4 !text-[11px]"
              >
                Inquire
              </button>
            </div>
          ))}
        </div>

        <div className="text-[12px] text-[#6B7280] text-center shrink-0">
          For executive or concierge applications, write directly to <span className="font-semibold text-[#0B1F3A]">talent@solenehotels.com</span>.
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               MEMBERSHIP MODAL                             */
/* -------------------------------------------------------------------------- */

function MembershipModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div
        className="relative bg-[#0B1F3A] text-white w-full max-w-xl rounded-[24px] overflow-hidden shadow-2xl p-8 border border-[#C9A96E]/40 space-y-6 my-auto flex flex-col"
        style={{ maxHeight: "90vh" }}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4 shrink-0">
          <div className="flex items-center gap-2">
            <RiSparklingLine size={24} className="text-[#C9A96E]" />
            <h3 className="font-serif font-bold text-[24px] text-white">The Solène Circle</h3>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white">
            <RiCloseLine size={22} />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto flex-1">
          <p className="text-[14px] leading-relaxed text-white/80">
            An invitation-only fellowship for guests who view travel not as consumption, but as preservation and renewal.
          </p>

          <div className="space-y-3 text-[13px]">
            <div className="p-4 rounded-xl bg-[#142C4E] border border-[#C9A96E]/20 flex items-start gap-3">
              <RiShieldCheckLine size={18} className="text-[#C9A96E] shrink-0 mt-0.5" />
              <div>
                <strong>Guaranteed Sanctuary Allotment:</strong> Priority suite reservation rights during high solstices and peak season windows.
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#142C4E] border border-[#C9A96E]/20 flex items-start gap-3">
              <RiShieldCheckLine size={18} className="text-[#C9A96E] shrink-0 mt-0.5" />
              <div>
                <strong>Private Aviation & Yacht Coordination:</strong> Dedicated private dispatch for seaplanes, helicopters, and chauffeured transfers.
              </div>
            </div>
            <div className="p-4 rounded-xl bg-[#142C4E] border border-[#C9A96E]/20 flex items-start gap-3">
              <RiShieldCheckLine size={18} className="text-[#C9A96E] shrink-0 mt-0.5" />
              <div>
                <strong>Customized Sleep & Nutrition Dossier:</strong> Personalized botanical wellness protocols curated across every Solène property.
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            toast.success("Membership nomination requested. A Senior Concierge will review your credentials.");
            onClose();
          }}
          className="btn-bronze w-full text-center shrink-0"
        >
          Request Circle Invitation
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               COOKIES MODAL                                */
/* -------------------------------------------------------------------------- */

function CookiesModal({ onClose }: { onClose: () => void }) {
  const [analytics, setAnalytics] = useState(true);
  const [personalization, setPersonalization] = useState(true);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div
        className="relative bg-white text-[#1A2238] w-full max-w-lg rounded-[24px] overflow-hidden shadow-2xl p-7 border border-[#0B1F3A]/10 space-y-5 my-auto flex flex-col"
        style={{ maxHeight: "90vh" }}
      >
        <div className="flex items-center justify-between border-b border-[#0B1F3A]/10 pb-3 shrink-0">
          <h3 className="font-serif font-bold text-[20px] text-[#0B1F3A]">Cookie & Privacy Controls</h3>
          <button onClick={onClose} className="text-[#6B7280] hover:text-[#0B1F3A]">
            <RiCloseLine size={20} />
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto flex-1">
          <p className="text-[13px] text-[#6B7280] leading-relaxed">
            We utilize minimal telemetry solely to ensure swift reservation performance and retain your preferred currency and sanctuary view.
          </p>

          <div className="space-y-3 text-[14px]">
            <div className="flex items-center justify-between p-3 rounded-lg bg-[#F5EFE4]">
              <div>
                <div className="font-bold text-[#0B1F3A]">Essential Sanctuary Cookies</div>
                <div className="text-[12px] text-[#6B7280]">Required for reservation cart and security.</div>
              </div>
              <span className="text-[11px] font-bold text-[#C9A96E] uppercase">Always Active</span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-[#F5EFE4]">
              <div>
                <div className="font-bold text-[#0B1F3A]">Performance & Load Speed</div>
                <div className="text-[12px] text-[#6B7280]">Measures network speed to remote island servers.</div>
              </div>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="accent-[#0B1F3A] w-4 h-4 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-[#F5EFE4]">
              <div>
                <div className="font-bold text-[#0B1F3A]">Preference Customization</div>
                <div className="text-[12px] text-[#6B7280]">Remembers language and temperature scale.</div>
              </div>
              <input
                type="checkbox"
                checked={personalization}
                onChange={(e) => setPersonalization(e.target.checked)}
                className="accent-[#0B1F3A] w-4 h-4 cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2 shrink-0">
          <button
            onClick={() => {
              toast.success("Preferences preserved.");
              onClose();
            }}
            className="btn-bronze !py-2 !px-6 text-[12px]"
          >
            Save Preferences
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                         EXPERIENCE DETAIL MODAL                            */
/* -------------------------------------------------------------------------- */

function ExperienceDetailModal({
  experience,
  onClose,
  onBook,
}: {
  experience: (typeof experiences)[0];
  onClose: () => void;
  onBook: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div
        className="relative bg-white text-[#1A2238] w-full max-w-2xl rounded-[24px] overflow-hidden shadow-2xl border border-[#0B1F3A]/10 my-auto flex flex-col"
        style={{ maxHeight: "90vh" }}
      >
        <div className="relative h-[260px] overflow-hidden shrink-0">
          <img src={experience.img} alt={experience.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80"
          >
            <RiCloseLine size={20} />
          </button>
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C9A96E]">
              {experience.tag} · {experience.duration}
            </span>
            <h3 className="font-serif font-bold text-[28px] mt-1">{experience.title}</h3>
          </div>
        </div>

        <div className="p-7 space-y-4 overflow-y-auto flex-1">
          <p className="text-[15px] font-medium text-[#0B1F3A] leading-relaxed">
            {experience.desc}
          </p>
          <p className="text-[14px] text-[#6B7280] leading-relaxed">
            {experience.details}
          </p>

          <div className="p-4 rounded-xl bg-[#F5EFE4] flex items-center justify-between text-[13px]">
            <div>
              <span className="text-[#6B7280]">Physical Demand:</span>{" "}
              <strong className="text-[#0B1F3A]">{experience.difficulty}</strong>
            </div>
            <div>
              <span className="text-[#6B7280]">Inclusions:</span>{" "}
              <strong className="text-[#0B1F3A]">Naturalist, Equipment & Tasting</strong>
            </div>
          </div>

          <div className="pt-3 flex items-center justify-between gap-4">
            <button onClick={onClose} className="btn-outline-bronze !py-2.5 !px-5 text-[12px]">
              Close
            </button>
            <button onClick={onBook} className="btn-bronze !py-2.5 !px-7 text-[12px] font-semibold">
              Reserve With Stay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
