import { useEffect, useState } from "react";

/* -------------------------------------------------------------------------- */
/*  Content                                                                   */
/* -------------------------------------------------------------------------- */

const navLinks = [
  { label: "The Clubs", href: "#clubs" },
  { label: "Membership", href: "#membership" },
  { label: "Tennis", href: "#play" },
  { label: "Equipment", href: "#equipment" },
  { label: "Club Life", href: "#day" },
  { label: "About", href: "#about" },
];

const footerLinks = [
  { label: "The clubs", href: "#clubs" },
  { label: "Membership", href: "#membership" },
  { label: "Tennis", href: "#play" },
  { label: "Club life", href: "#day" },
  { label: "About", href: "#about" },
];

const tabs = [
  {
    id: "find",
    label: "Find a partner",
    heading: ["Your next game begins with", "the right introduction."],
    body: [
      "As a member, you can tell the club team your level, schedule and the kind",
      "of game you enjoy. They’ll introduce you to other members for a friendly",
      "hit or a singles or doubles match.",
    ],
    cta: "Explore membership",
    href: "#membership",
    caption: ["New faces, familiar courts and more", "good games to look forward to."],
  },
  {
    id: "club-play",
    label: "Club play",
    heading: ["A standing game,", "whenever you want one."],
    body: [
      "From early singles before work to long Sunday doubles, tell us how you like",
      "to play and we’ll match you with members who play the same way — at the",
      "same pace, on the same kind of morning.",
    ],
    cta: "Discover club play",
    href: "#membership",
    caption: ["A weekly rhythm, a favourite court", "and a game that always shows up."],
  },
  {
    id: "tournaments",
    label: "Tournaments",
    heading: ["A calendar built around", "the joy of competition."],
    body: [
      "From friendly round robins to the Open Traditionalist, our tournaments are",
      "made for members who love a scoreboard. Enter one event or play the whole",
      "season — the gallery is always full.",
    ],
    cta: "Ask about tournaments",
    href: "#membership",
    caption: ["A date in the diary, a reason to practise", "and a gallery full of familiar faces."],
  },
  {
    id: "club-life",
    label: "Club life",
    heading: ["The club continues", "long after match point."],
    body: [
      "Stay for a long lunch, a quiet hour by the pool or a table that runs late",
      "into the evening. The team can arrange a court, a table or a place to stay —",
      "so the day never has to end at the baseline.",
    ],
    cta: "Explore club life",
    href: "#day",
    caption: ["Long lunches, quiet corners and", "friendships that outlast the match."],
  },
];

const galleryItems = [
  {
    src: "/images/partner-1.jpg",
    alt: "A club member in white tennis clothes resting against the net on a hard court, with her racket and balls beside her.",
    tilt: "-5.5deg",
    mobileTilt: "-4deg",
    desktop: { left: "0.7%", top: "-1.4%", width: "11.8%" },
  },
  {
    src: "/images/partner-2.jpg",
    alt: "A player in a white visor and cream polo leaning on the net under a late-afternoon sun.",
    tilt: "-3.5deg",
    mobileTilt: "-2.5deg",
    desktop: { left: "19.8%", top: "23%", width: "14.2%" },
  },
  {
    src: "/images/partner-3.jpg",
    alt: "Two players in white and lilac tennis whites talking at the net, with rackets and balls at their feet.",
    tilt: "6.5deg",
    mobileTilt: "3deg",
    desktop: { left: "42.2%", top: "0%", width: "16.1%" },
  },
  {
    src: "/images/partner-4.jpg",
    alt: "Two players shaking hands over the net on a sunlit blue court.",
    tilt: "-7deg",
    mobileTilt: "-4.5deg",
    desktop: { left: "66.5%", top: "8.2%", width: "10.65%" },
  },
  {
    src: "/images/partner-5.jpg",
    alt: "A member in a white visor sitting on a wooden bench beside her racket after a match.",
    tilt: "-6deg",
    mobileTilt: "-4deg",
    desktop: { left: "85.1%", top: "24.3%", width: "12.45%" },
  },
];

const mobileGalleryLayout = [
  "col-start-1 row-start-1 w-[78%] justify-self-start",
  "col-start-2 row-start-1 mt-10 w-[92%] justify-self-end sm:mt-14",
  "col-span-2 row-start-2 my-1 w-[58%] justify-self-center sm:w-[46%]",
  "col-start-1 row-start-3 w-[82%] justify-self-start",
  "col-start-2 row-start-3 mt-10 w-[90%] justify-self-end",
];

const quotes = [
  {
    lines: [
      [{ text: "I’ve spent most of " }, { text: "my life", accent: true }, { text: " on a court." }],
      [{ text: "Here, I still look " }, { text: "forward", accent: true }, { text: " to the first" }],
      [{ text: "ball, the familiar faces, and the " }, { text: "hours", accent: true }],
      [{ text: "that follow a match." }],
    ],
  },
  {
    lines: [
      [{ text: "The court tells you the " }, { text: "truth.", accent: true }],
      [{ text: "There is no hiding from a ball" }],
      [{ text: "coming " }, { text: "straight at you", accent: true }, { text: " — and I have" }],
      [{ text: "always loved that honesty." }],
    ],
  },
  {
    lines: [
      [{ text: "What I remember most is not the score." }],
      [{ text: "It is " }, { text: "the hour after", accent: true }, { text: ", when nobody" }],
      [{ text: "wants to be the first to leave" }],
      [{ text: "the table.", accent: true }],
    ],
  },
  {
    lines: [
      [{ text: "Every club has a champion somewhere." }],
      [{ text: "The rare ones make a beginner feel" }],
      [{ text: "they " }, { text: "belong", accent: true }, { text: " before they have" }],
      [{ text: "even won a game." }],
    ],
  },
  {
    lines: [
      [{ text: "I came for the tennis. I stayed for" }],
      [{ text: "the people", accent: true }, { text: " who still call me at seven" }],
      [{ text: "in the morning to ask if I’m" }],
      [{ text: "free for a hit.", accent: true }],
    ],
  },
  {
    lines: [
      [{ text: "The scoreboard " }, { text: "forgets you", accent: true }, { text: " quickly." }],
      [{ text: "The people on the " }, { text: "next court", accent: true }, { text: " do not." }],
      [{ text: "They remember your " }, { text: "slice", accent: true }, { text: " and save" }],
      [{ text: "you a seat on the terrace." }],
    ],
  },
  {
    lines: [
      [{ text: "I learned to play on " }, { text: "red clay", accent: true }, { text: " in the heat." }],
      [{ text: "I stayed for the " }, { text: "long lunches", accent: true }, { text: " and the" }],
      [{ text: "quiet of a " }, { text: "Monday morning", accent: true }, { text: " court" }],
      [{ text: "with nowhere else to be." }],
    ],
  },
  {
    lines: [
      [{ text: "A good club does not " }, { text: "impress", accent: true }, { text: " you" }],
      [{ text: "on the first visit. It " }, { text: "makes room", accent: true }],
      [{ text: "for you by the " }, { text: "second", accent: true }, { text: " — and" }],
      [{ text: "knows your coffee by the third." }],
    ],
  },
  {
    lines: [
      [{ text: "Tennis taught me to " }, { text: "wait", accent: true }, { text: " a beat" }],
      [{ text: "before the next shot. The " }, { text: "club", accent: true }],
      [{ text: "teaches the same: " }, { text: "linger", accent: true }, { text: " a little," }],
      [{ text: "and let the afternoon unfold." }],
    ],
  },
  {
    lines: [
      [{ text: "People ask what I " }, { text: "miss", accent: true }, { text: " about" }],
      [{ text: "the tour. I miss the " }, { text: "roar", accent: true }, { text: "," }],
      [{ text: "never the travel. Here I get the " }, { text: "quiet", accent: true }],
      [{ text: "and the game, without the noise." }],
    ],
  },
];

const clubs = [
  {
    no: "01",
    city: "San Francisco",
    region: "California",
    name: "The Home Club",
    detail: "12 hard courts · Members’ lounge · Pro shop",
    tag: "Home club",
  },
  {
    no: "02",
    city: "Lake Como",
    region: "Italy",
    name: "Villa Pliniana Courts",
    detail: "4 clay courts · Lakeside terrace · Guest rooms",
    tag: "Lakeside",
  },
  {
    no: "03",
    city: "Montecito",
    region: "California",
    name: "Oak Creek Club",
    detail: "8 hard courts · Garden restaurant · Spa",
    tag: "Coastal",
  },
  {
    no: "04",
    city: "Palm Beach",
    region: "Florida",
    name: "Evergreen House",
    detail: "10 clay courts · Racquets studio · Pool",
    tag: "Seasonal",
  },
  {
    no: "05",
    city: "Oxfordshire",
    region: "England",
    name: "The Manor Courts",
    detail: "6 grass courts · Clubhouse suites · Library",
    tag: "Summer",
  },
  {
    no: "06",
    city: "Provence",
    region: "France",
    name: "Bastide des Cyprès",
    detail: "5 clay courts · Farm-to-table kitchen · Pool",
    tag: "Retreat",
  },
  {
    no: "07",
    city: "Melbourne",
    region: "Australia",
    name: "Fitzroy Gardens Club",
    detail: "7 hard courts · Rooftop lounge · Gym",
    tag: "City",
  },
];

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

const delay = (ms) => ({ "--reveal-delay": `${ms}ms` });

const ctaClass =
  "inline-flex h-10 items-center justify-center gap-1 bg-[#EDECEC] px-[11px] text-[clamp(9px,0.7vw,10px)] font-semibold uppercase leading-none tracking-[0.02em] text-ink transition-colors duration-300 hover:bg-[#E3E2E2] lg:h-[clamp(30px,2.3vw,33px)] lg:px-[clamp(10px,0.82vw,12px)]";

function useReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    root.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    elements.forEach((element) => observer.observe(element));

    // HMR or late renders can mount new reveal targets after the first pass.
    const mutations = new MutationObserver(() => {
      document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((element) => observer.observe(element));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);
}

/* -------------------------------------------------------------------------- */
/*  Icons                                                                     */
/* -------------------------------------------------------------------------- */

function ArrowUpRight({ className = "h-3.5 w-3.5" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

function ArrowRight({ className = "h-3.5 w-3.5" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <path d="M2.5 8h11M9.5 4l4 4-4 4" />
    </svg>
  );
}

function ArrowLeft({ className = "h-3.5 w-3.5" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <path d="M13.5 8h-11M6.5 4l-4 4 4 4" />
    </svg>
  );
}

function ArrowUp({ className = "h-3.5 w-3.5" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <path d="M8 13V3M4 7l4-4 4 4" />
    </svg>
  );
}

function CloseIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" focusable="false" className={className}>
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
    </svg>
  );
}

function MenuIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" focusable="false" className={className}>
      <path d="M2.5 5h11M2.5 11h11" />
    </svg>
  );
}

function RacketIcon({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={className}>
      <g transform="rotate(-38 12 12)">
        <ellipse cx="12" cy="8" rx="4.6" ry="6" />
        <path d="M8.9 4.4h6.2M8.2 7.6h7.6M8.4 10.8h7.2M10.6 2.1v11.8M13.4 2.1v11.8" opacity=".6" />
        <path d="M12 14v3.2" />
        <path d="M10.9 17.2h2.2v4.6h-2.2z" fill="currentColor" stroke="none" />
      </g>
      <circle cx="18.8" cy="6" r="1.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Header + announcement                                                     */
/* -------------------------------------------------------------------------- */

function Header({ menuOpen, setMenuOpen }) {
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, setMenuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="relative z-40 bg-paper">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-7 lg:px-[34px]">
        <div className="grid grid-cols-[1fr_auto_1fr] items-start pt-5 lg:pt-[clamp(28px,2.3vw,33px)]">
          <nav aria-label="Primary" className="hidden items-center gap-x-[1.25vw] lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="-my-2 py-2 text-[8px] font-medium uppercase leading-none tracking-[0.065em] text-ink transition-colors duration-300 hover:text-rust"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="-ml-2 inline-flex h-11 w-11 items-center justify-center text-ink transition-colors duration-300 hover:text-rust lg:hidden"
          >
            {menuOpen ? <CloseIcon className="h-[18px] w-[18px]" /> : <MenuIcon className="h-[18px] w-[18px]" />}
          </button>

          <a href="#top" aria-label="Traditionalist Private Tennis Club — home" className="justify-self-center text-center lg:mt-[10px]">
            <span className="mx-auto block w-fit border-b-2 border-ink pb-[3px] font-serif text-[30px] leading-none tracking-[-0.02em] text-ink sm:text-[31px] lg:text-[clamp(30px,2.4vw,34.5px)]">
              Traditionalist
            </span>
            <span className="mt-[5px] block pl-[0.31em] text-[8px] font-semibold uppercase leading-none tracking-[0.31em] text-ink sm:pl-[0.33em] sm:text-[9px] sm:tracking-[0.33em]">
              Private Tennis Club
            </span>
          </a>

          <a
            href="#membership"
            className="hidden -my-2 justify-self-end py-2 text-[8px] font-medium uppercase leading-none tracking-[0.065em] text-ink transition-colors duration-300 hover:text-rust sm:inline-flex sm:min-h-[24px] sm:items-center"
          >
            Sign-in
          </a>
        </div>

        {menuOpen && (
          <div id="mobile-menu" className="animate-panel-in border-t border-ink/10 pb-3 pt-3 lg:hidden">
            <nav aria-label="Mobile primary">
              <ul className="grid grid-cols-2 gap-x-6">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      className="flex min-h-[46px] items-center justify-between border-b border-ink/10 text-[10.5px] font-medium uppercase tracking-[0.1em] text-ink"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 text-ink/40" />
                    </a>
                  </li>
                ))}
                <li className="sm:hidden">
                  <a
                    href="#membership"
                    onClick={closeMenu}
                    className="flex min-h-[46px] items-center justify-between border-b border-ink/10 text-[10.5px] font-medium uppercase tracking-[0.1em] text-ink"
                  >
                    Sign-in
                    <ArrowUpRight className="h-3 w-3 text-ink/40" />
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

function AnnouncementBar({ onDismiss }) {
  return (
    <div className="mt-5 bg-paper lg:mt-[clamp(26px,2.45vw,36px)]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-7 lg:px-[34px]">
        <div className="relative flex min-h-[38px] items-stretch justify-center bg-announce text-ink lg:min-h-[33px]">
          <div className="flex min-w-0 max-w-full flex-wrap items-stretch justify-center pr-9">
            <span className="hidden items-center pl-5 pr-2.5 sm:flex" aria-hidden="true">
              <RacketIcon className="h-[17px] w-[17px]" />
            </span>
            <p className="flex items-center px-4 py-2 text-center text-[11px] leading-[1.35] tracking-[0.005em] text-ink sm:py-0 sm:pl-0 sm:pr-3 sm:text-left sm:text-[11.5px]">
              <span className="sm:hidden">Open Traditionalist Tournament · Dec 4, 2026</span>
              <span className="hidden sm:inline">The next Open Traditionalist Tennis Tournament, Dec 4, 2026</span>
            </p>
            <a
              href="mailto:tournaments@traditionalist.club?subject=Open%20Traditionalist%20Tennis%20Tournament%20%E2%80%94%20Registration"
              className="flex shrink-0 items-center gap-1.5 bg-register px-4 py-2 text-[9px] font-semibold uppercase leading-none tracking-[0.1em] text-ink transition-colors duration-300 hover:bg-[#E8D5C5] sm:min-h-[33px] sm:gap-2 sm:py-0 lg:px-[21px]"
            >
              Register
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss announcement"
            className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-ink/75 transition-colors duration-300 hover:text-ink"
          >
            <CloseIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section className="bg-paper">
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-10 pt-9 sm:px-7 sm:pb-12 sm:pt-12 lg:px-[34px] lg:pb-10 lg:pt-[clamp(50px,4.2vw,60px)]">
        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-[minmax(360px,31%)_minmax(0,30%)] lg:gap-x-8 lg:gap-y-0">
          <h1
            data-reveal
            className="font-serif text-[clamp(3rem,12vw,3.6rem)] leading-[0.9] tracking-[-0.018em] text-ink lg:text-[clamp(3.1rem,4.2vw,3.9rem)] lg:leading-[0.86]"
          >
            Tennis, wherever
            <br />
            life takes you.
          </h1>

          <div data-reveal style={delay(110)} className="lg:pt-[8px]">
            <p className="max-w-[250px] text-[12.5px] leading-[1.45] tracking-[-0.002em] text-ink/90 lg:text-[clamp(11px,0.85vw,12.2px)]">
              Seven places to play, from our home club
              <br className="hidden sm:inline" /> in San Francisco to the shores of Lake Como.
            </p>
            <a href="#membership" className={`${ctaClass} mt-[13px]`}>
              Enquire about membership
            </a>
          </div>
        </div>

        <div data-reveal style={delay(200)} className="mt-8 lg:mt-[35px]">
          <img
            src="/images/hero-club.jpg"
            alt="Aerial view of the Traditionalist home club: a cluster of tennis courts beside a quiet river, surrounded by trees and residences."
            width="2400"
            height="1350"
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/3] w-full object-cover object-center sm:aspect-[16/9] lg:aspect-[2.465/1]"
          />
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Partner / play section                                                    */
/* -------------------------------------------------------------------------- */

function GalleryItem({ item, wrapperClass = "", style, tilt = "0deg", revealDelay = "0ms" }) {
  return (
    <div className={wrapperClass} data-reveal style={{ ...style, "--reveal-delay": revealDelay }}>
      <figure className="gallery-card" style={{ "--tilt": tilt }}>
        <img
          src={item.src}
          alt={item.alt}
          width="900"
          height="1200"
          loading="lazy"
          decoding="async"
          className="aspect-[3/4] w-full object-cover"
        />
      </figure>
    </div>
  );
}

function PlaySection() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const activeIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.id === activeId),
  );
  const activeTab = tabs[activeIndex];

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    setActiveId(nextTab.id);
    requestAnimationFrame(() => document.getElementById(`tab-${nextTab.id}`)?.focus());
  };

  return (
    <section id="play" className="scroll-mt-4 bg-mist">
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-14 pt-16 sm:px-7 sm:pb-16 sm:pt-[68px] lg:px-[34px] lg:pb-[clamp(40px,3.4vw,50px)] lg:pt-[clamp(56px,4.65vw,68px)]">
        <div
          role="tablist"
          aria-label="Ways to play at Traditionalist"
          data-reveal
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-0.5 sm:gap-x-8 lg:gap-x-[1.95vw]"
        >
          {tabs.map((tab, index) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="play-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`py-1.5 font-serif text-[20px] leading-none tracking-[-0.005em] transition-colors duration-300 sm:text-[21px] ${
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div id="play-panel" role="tabpanel" aria-labelledby={`tab-${activeId}`}>
          <div key={activeTab.id} className="animate-tab-in">
            <h2 className="mx-auto mt-9 max-w-[780px] text-center font-serif text-[clamp(2.2rem,8.6vw,2.85rem)] leading-[1.03] tracking-[-0.015em] text-ink lg:mt-[41px] lg:text-[clamp(2.5rem,3.42vw,3.15rem)] lg:leading-[0.92]">
              {activeTab.heading[0]}
              <br />
              {activeTab.heading[1]}
            </h2>

            <p className="mx-auto mt-5 max-w-[520px] text-center text-[14px] leading-[1.42] text-ink/90 sm:text-[14.5px] lg:max-w-[clamp(350px,30.9vw,445px)] lg:text-[clamp(10.8px,0.85vw,12.3px)] lg:leading-[1.48]">
              {activeTab.body.map((line, index) => (
                <span key={line}>
                  {line}
                  {index < activeTab.body.length - 1 && (
                    <>
                      <br className="hidden lg:inline" />{" "}
                    </>
                  )}
                </span>
              ))}
            </p>

            <div className="mt-7 flex justify-center lg:mt-[23px]">
              <a href={activeTab.href} className={`${ctaClass} lg:gap-[5px]`}>
                {activeTab.cta}
                <ArrowRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="mt-12 lg:mt-[52px]">
            <div className="relative mx-auto hidden aspect-[1372/348] w-full max-w-[1372px] lg:block">
              {galleryItems.map((item, index) => (
                <GalleryItem
                  key={item.src}
                  item={item}
                  tilt={item.tilt}
                  revealDelay={`${index * 80}ms`}
                  style={item.desktop}
                  wrapperClass="absolute"
                />
              ))}
            </div>

            <div className="mx-auto grid max-w-[620px] grid-cols-2 gap-x-4 sm:gap-x-6 lg:hidden">
              {galleryItems.map((item, index) => (
                <GalleryItem
                  key={item.src}
                  item={item}
                  tilt={item.mobileTilt}
                  revealDelay={`${index * 70}ms`}
                  wrapperClass={mobileGalleryLayout[index]}
                />
              ))}
            </div>
          </div>

          <div key={`caption-${activeTab.id}`} className="animate-tab-in mt-9 text-center lg:mt-[28px]">
            <p className="mx-auto max-w-[290px] text-[12.5px] leading-[1.42] text-muted lg:max-w-[270px] lg:text-[clamp(10.5px,0.84vw,12px)] lg:leading-[1.22]">
              {activeTab.caption[0]}
              <br />
              {activeTab.caption[1]}
            </p>
            <span aria-hidden="true" className="mt-2 inline-block text-[13px] font-light leading-none text-ink/70 lg:mt-[9px] lg:text-[12px]">
              +
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Quote carousel                                                            */
/* -------------------------------------------------------------------------- */

function QuoteText({ lines }) {
  return (
    <blockquote className="font-serif text-[clamp(2.2rem,9.2vw,2.95rem)] leading-[1.06] tracking-[-0.012em] text-ink lg:text-[clamp(2.85rem,4.12vw,3.75rem)] lg:leading-[1.012]">
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="lg:block">
          {lineIndex > 0 ? " " : null}
          {line.map((segment, segmentIndex) =>
            segment.accent ? (
              <em key={segmentIndex} className="not-italic text-rust">
                {segment.text}
              </em>
            ) : (
              <span key={segmentIndex}>{segment.text}</span>
            ),
          )}
        </span>
      ))}
    </blockquote>
  );
}

function QuoteSection() {
  const [index, setIndex] = useState(0);
  const quote = quotes[index];

  const goTo = (step) => setIndex((current) => (current + step + quotes.length) % quotes.length);

  return (
    <section id="about" className="overflow-hidden bg-sand">
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-10 pt-[76px] sm:px-7 sm:pb-12 sm:pt-24 lg:px-[34px] lg:pb-[clamp(28px,2.55vw,36px)] lg:pt-[clamp(110px,9.45vw,136px)]">
        <div className="relative lg:ml-[23.6%] lg:w-[54.1%]">
          <div
            aria-hidden="true"
            className="pointer-events-none h-[42px] select-none font-serif text-[104px] leading-[0.55] tracking-[-0.04em] text-ink lg:absolute lg:-left-[67px] lg:top-0 lg:h-auto lg:text-[150px]"
          >
            “
          </div>

          <div className="pt-4 lg:pt-[clamp(30px,2.55vw,37px)]">
            <div key={index} className="animate-quote-in" aria-live="polite" aria-atomic="true">
              <QuoteText lines={quote.lines} />
            </div>

            <div className="mt-10 border-t border-[#cbc4b9] pt-6 sm:mt-12 lg:mt-[clamp(96px,8.05vw,116px)] lg:pt-[28px]">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4 sm:gap-5 lg:gap-[27px]">
                  <img
                    src="/images/sophie-laurent.jpg"
                    alt="Portrait of Sophie Laurent"
                    width="60"
                    height="60"
                    loading="lazy"
                    decoding="async"
                    className="h-[52px] w-[52px] shrink-0 rounded-full object-cover object-[50%_18%] sm:h-[58px] sm:w-[58px] lg:h-[54px] lg:w-[54px]"
                  />
                  <div>
                    <p className="font-serif text-[23px] leading-none tracking-[-0.01em] text-ink lg:text-[25px]">Sophie Laurent</p>
                    <p className="mt-1.5 text-[11.5px] leading-[1.4] text-ink/80">Former professional tennis player</p>
                  </div>
                </div>

                <div className="flex items-center gap-0 self-start sm:self-auto" role="group" aria-label="Choose a reflection">
                  <button
                    type="button"
                    onClick={() => goTo(-1)}
                    aria-label="Previous reflection"
                    className="flex h-10 w-7 items-center justify-center text-ink transition-colors duration-300 hover:text-rust"
                  >
                    <ArrowLeft className="h-4 w-5" />
                  </button>
                  <span className="min-w-[26px] text-center text-[12px] font-medium tabular-nums tracking-[0.04em] text-ink">
                    {index + 1}/{quotes.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => goTo(1)}
                    aria-label="Next reflection"
                    className="flex h-10 w-7 items-center justify-center text-ink transition-colors duration-300 hover:text-rust"
                  >
                    <ArrowRight className="h-4 w-5" />
                  </button>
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
/*  Editorial day section                                                     */
/* -------------------------------------------------------------------------- */

function DaySection() {
  return (
    <section id="day" className="scroll-mt-4 bg-white">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-y-10 px-5 pb-16 pt-16 sm:px-7 sm:pt-20 lg:grid-cols-12 lg:gap-x-8 lg:px-[34px] lg:pb-[112px] lg:pt-[clamp(64px,5.55vw,80px)]">
        <div className="lg:col-span-6" data-reveal>
          <h2 className="font-serif text-[clamp(2.3rem,9vw,3rem)] leading-[0.98] tracking-[-0.015em] text-ink lg:text-[clamp(2.45rem,3.25vw,3.05rem)] lg:leading-[0.94]">
            The pleasure
            <br />
            of a day well played.
          </h2>

          <div className="mt-7 grid max-w-[500px] grid-cols-1 gap-x-9 gap-y-4 sm:grid-cols-2 lg:mt-[24px] lg:max-w-[clamp(440px,41.7vw,600px)] lg:gap-x-[clamp(38px,3.1vw,44px)]">
            <p className="text-[14px] leading-[1.42] text-ink/90 lg:text-[clamp(11.8px,0.96vw,13.8px)] lg:leading-[1.33]">
              After a match, there is no need to rush away.
              <br />
              Stay for a meal, take time to recover, or enjoy the company of people you have only just met on court.
            </p>
            <p className="text-[14px] leading-[1.42] text-ink/90 lg:text-[clamp(11.8px,0.96vw,13.8px)] lg:leading-[1.33]">
              When your plans extend beyond the club, our team can help you make more of the visit. Ask for local
              recommendations, a table for dinner, or an introduction to one of our favourite places nearby.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4">
            <a
              href="#clubs"
              className="group inline-flex w-fit items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors duration-300 hover:text-rust"
            >
              Discover the clubs
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <p id="equipment" className="max-w-[420px] scroll-mt-8 text-[12.5px] leading-[1.5] text-muted">
              Rackets, strings and fresh balls are ready at every club — just ask the pro shop before your match.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6" data-reveal style={delay(120)}>
          <figure className="lg:-mt-[4px]">
            <img
              src="/images/day-well-played.jpg"
              alt="A member enjoying a long, unhurried lunch in the warm, wood-panelled dining room of the club."
              width="1600"
              height="2400"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-[50%_28%] sm:aspect-[5/4] lg:aspect-[5/6] lg:object-[50%_24%]"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Clubs                                                                     */
/* -------------------------------------------------------------------------- */

function ClubsSection() {
  return (
    <section id="clubs" className="scroll-mt-4 bg-mist">
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-20 pt-20 sm:px-7 sm:pb-24 sm:pt-24 lg:px-[34px] lg:pb-[110px] lg:pt-[104px]">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <div className="lg:col-span-7" data-reveal>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-rust">The clubs</p>
            <h2 className="mt-4 font-serif text-[clamp(2.3rem,9vw,3rem)] leading-[0.98] tracking-[-0.015em] text-ink lg:text-[clamp(2.5rem,3.35vw,3.1rem)]">
              Seven places to play.
              <br />
              One way of belonging.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9" data-reveal style={delay(100)}>
            <p className="max-w-[360px] text-[14px] leading-[1.55] text-ink/80">
              From our home club in San Francisco to the shores of Lake Como, every Traditionalist club keeps its own
              character — and the same quiet obsession with the game.
            </p>
          </div>
        </div>

        <ul className="mt-12 border-t border-ink/15 lg:mt-[64px]">
          {clubs.map((club, index) => (
            <li
              key={club.no}
              data-reveal
              style={delay(index * 55)}
              className="group grid grid-cols-[2.25rem_1fr] items-start gap-x-3 gap-y-3 border-b border-ink/15 py-5 sm:grid-cols-12 sm:items-center sm:gap-x-6 sm:gap-y-0 sm:py-6 lg:py-7"
            >
              <span className="col-span-1 pt-1.5 font-sans text-[10px] font-semibold tracking-[0.12em] text-rust sm:pt-0">
                {club.no}
              </span>

              <div className="sm:col-span-5 lg:col-span-4">
                <h3 className="font-serif text-[27px] leading-none tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-rust sm:text-[29px] lg:text-[32px]">
                  {club.city}
                </h3>
                <p className="mt-1.5 text-[11.5px] uppercase tracking-[0.12em] text-muted">{club.region}</p>
              </div>

              <div className="col-start-2 sm:col-span-4 sm:col-start-auto lg:col-span-5">
                <p className="text-[13px] font-medium leading-[1.4] text-ink">{club.name}</p>
                <p className="mt-1 text-[12px] leading-[1.5] text-muted">{club.detail}</p>
              </div>

              <div className="col-start-2 sm:col-span-2 sm:col-start-auto sm:text-right">
                <span className="inline-flex items-center gap-2 text-[9.5px] font-medium uppercase tracking-[0.16em] text-muted transition-colors duration-300 group-hover:text-ink">
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-rust" />
                  {club.tag}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Membership                                                                */
/* -------------------------------------------------------------------------- */

function MembershipSection() {
  return (
    <section id="membership" className="relative scroll-mt-4 overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 hidden h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-paper/10 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 top-1/2 hidden h-[360px] w-[360px] -translate-y-1/2 rounded-full border border-paper/[0.07] lg:block"
      />

      <div className="relative mx-auto grid w-full max-w-[1440px] gap-y-10 px-5 py-20 sm:px-7 sm:py-24 lg:grid-cols-12 lg:gap-x-8 lg:px-[34px] lg:py-[104px]">
        <div className="lg:col-span-7" data-reveal>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cream">Membership</p>
          <h2 className="mt-5 font-serif text-[clamp(2.7rem,11vw,3.8rem)] leading-[0.96] tracking-[-0.015em] text-paper lg:text-[clamp(3rem,4vw,4rem)]">
            Begin with
            <br />
            a conversation.
          </h2>
          <p className="mt-6 max-w-[460px] text-[15px] leading-[1.55] text-paper/75">
            Membership is by enquiry and a round of introductions. Tell us where you play, how often, and what you are
            hoping to find in a club. Our membership team will reply within two working days.
          </p>
        </div>

        <div className="flex flex-col justify-end lg:col-span-5 lg:col-start-8" data-reveal style={delay(120)}>
          <a
            href="mailto:membership@traditionalist.club?subject=Membership%20enquiry"
            className="group flex min-h-[54px] items-center justify-between gap-6 bg-announce px-6 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors duration-300 hover:bg-white"
          >
            Enquire about membership
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <div className="mt-7 space-y-1.5 text-[12.5px] leading-[1.55] text-paper/70">
            <p className="pb-1 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-paper/65">Membership office</p>
            <p>
              <a href="mailto:membership@traditionalist.club" className="underline-offset-4 transition-colors duration-300 hover:text-paper hover:underline">
                membership@traditionalist.club
              </a>
            </p>
            <p>
              <a href="tel:+14155550184" className="underline-offset-4 transition-colors duration-300 hover:text-paper hover:underline">
                +1 (415) 555-0184
              </a>
            </p>
            <p className="max-w-[380px] pt-3 text-paper/65">
              Already a member? Sign in through the club app or write to{" "}
              <a
                href="mailto:concierge@traditionalist.club"
                className="text-paper/90 underline decoration-paper/35 underline-offset-4 transition-colors duration-300 hover:text-paper hover:decoration-paper"
              >
                concierge@traditionalist.club
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

function Footer() {
  return (
    <footer id="contact" className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-8 pt-2 sm:px-7 lg:px-[34px]">
        <div className="grid gap-y-10 border-t border-paper/15 pt-10 lg:grid-cols-12 lg:gap-x-8 lg:pt-12">
          <div className="lg:col-span-5">
            <a href="#top" aria-label="Traditionalist Private Tennis Club — back to top" className="inline-block">
              <span className="block w-fit border-b-2 border-paper pb-[3px] font-serif text-[30px] leading-none tracking-[-0.02em] text-paper">
                Traditionalist
              </span>
              <span className="mt-[6px] block pl-[0.33em] text-[9px] font-semibold uppercase leading-none tracking-[0.33em] text-paper">
                Private Tennis Club
              </span>
            </a>
            <p className="mt-6 max-w-[300px] font-serif text-[24px] leading-[1.12] text-paper/90">
              Seven places to play. One quiet obsession.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:col-span-7 lg:gap-x-8">
            <div>
              <h3 className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-paper/65">Explore</h3>
              <ul className="mt-4 space-y-2.5 text-[13px] text-paper/80">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="inline-block py-0.5 transition-colors duration-300 hover:text-paper">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-paper/65">Visit</h3>
              <address className="mt-4 space-y-0.5 text-[13px] not-italic leading-[1.65] text-paper/75">
                <p className="text-paper">The Home Club</p>
                <p>1000 Washington Street</p>
                <p>San Francisco, CA 94108</p>
                <p className="pt-2 text-paper/65">Mon–Fri · 9am–6pm PT</p>
              </address>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-paper/65">Contact</h3>
              <ul className="mt-4 space-y-2.5 text-[13px] text-paper/80 [overflow-wrap:anywhere]">
                <li>
                  <a href="mailto:membership@traditionalist.club" className="underline-offset-4 transition-colors duration-300 hover:text-paper hover:underline">
                    membership@traditionalist.club
                  </a>
                </li>
                <li>
                  <a href="tel:+14155550184" className="underline-offset-4 transition-colors duration-300 hover:text-paper hover:underline">
                    +1 (415) 555-0184
                  </a>
                </li>
                <li>
                  <a href="mailto:tournaments@traditionalist.club" className="underline-offset-4 transition-colors duration-300 hover:text-paper hover:underline">
                    tournaments@traditionalist.club
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-paper/10 pt-6 text-[11px] leading-[1.5] text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Traditionalist Private Tennis Club. Concept recreation for demonstration.</p>
          <a href="#top" className="inline-flex w-fit items-center gap-2 text-paper/80 transition-colors duration-300 hover:text-paper">
            Back to top
            <ArrowUp className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  App                                                                       */
/* -------------------------------------------------------------------------- */

export default function App() {
  useReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [announcementOpen, setAnnouncementOpen] = useState(true);

  return (
    <div id="top" className="min-h-screen bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-[11px] focus:font-semibold focus:uppercase focus:tracking-[0.1em] focus:text-paper"
      >
        Skip to content
      </a>

      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {announcementOpen && <AnnouncementBar onDismiss={() => setAnnouncementOpen(false)} />}

      <main id="main">
        <Hero />
        <PlaySection />
        <QuoteSection />
        <DaySection />
        <ClubsSection />
        <MembershipSection />
      </main>

      <Footer />
    </div>
  );
}
