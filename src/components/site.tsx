import { Link, useLocation } from "@tanstack/react-router";
import { Check, ChevronDown, MapPin } from "lucide-react";
import type { ReactNode } from "react";

import giftPattern from "@/assets/a6.webp";
import globe from "@/assets/a7.svg";
import logo from "@/assets/a8.png";
import {
  DISCORD_URL,
  STATUS_URL,
  TRUSTPILOT_URL,
  formatInr,
  freeHighlights,
  locationSummary,
  locations,
  services,
  type Plan,
  type PlanLocation,
} from "@/lib/plans";

const star = (cx: number, cy: number, r: number) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const d = i % 2 ? r * 0.4 : r;
    return `${(cx + d * Math.cos(a)).toFixed(2)},${(cy + d * Math.sin(a)).toFixed(2)}`;
  }).join(" ");

const US_STARS = Array.from({ length: 9 }, (_, row) =>
  Array.from({ length: row % 2 ? 5 : 6 }, (_, col) =>
    star((row % 2 ? 2.53 : 1.27) + col * 2.53, 1.08 * (row + 1), 0.62),
  ),
).flat();

export function Flag({
  code,
  className = "flag",
}: {
  code: PlanLocation["code"];
  className?: string;
}) {
  if (code === "IN") {
    return (
      <svg
        className={className}
        viewBox="0 0 30 20"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="30" height="20" fill="#fff" />
        <rect width="30" height="6.67" fill="#ff9933" />
        <rect y="13.33" width="30" height="6.67" fill="#138808" />
        <g stroke="#000080" strokeWidth="0.3" fill="none">
          <circle cx="15" cy="10" r="2.7" />
          {Array.from({ length: 12 }, (_, i) => (
            <line
              key={i}
              x1="12.3"
              y1="10"
              x2="17.7"
              y2="10"
              transform={`rotate(${i * 15} 15 10)`}
            />
          ))}
        </g>
      </svg>
    );
  }
  return (
    <svg
      className={className}
      viewBox="0 0 38 20"
      preserveAspectRatio="xMinYMid slice"
      aria-hidden="true"
    >
      <rect width="38" height="20" fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} y={(i * 40) / 13} width="38" height={20 / 13} fill="#b22234" />
      ))}
      <rect width="15.2" height={140 / 13} fill="#3c3b6e" />
      {US_STARS.map((points) => (
        <polygon key={points} points={points} fill="#fff" />
      ))}
    </svg>
  );
}

export function Art({
  src,
  label,
  className,
}: {
  src: string;
  label?: string;
  className: string;
}) {
  return (
    <div
      className={className}
      style={{ backgroundImage: `url("${src}")` }}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    />
  );
}

export function DiscordIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"
      />
    </svg>
  );
}

export function DiscordButton({
  children = "Join Discord",
  className = "pill-primary",
  label,
}: {
  children?: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <a
      className={`pill ${className}`}
      href={DISCORD_URL}
      target="_blank"
      rel="noopener"
      {...(label ? { "aria-label": label } : {})}
    >
      <DiscordIcon />
      {children}
    </a>
  );
}

const on = { className: "on" };
const close = (e: { currentTarget: HTMLElement }) => e.currentTarget.blur();

export function Header() {
  const { pathname } = useLocation();
  const inService = services.some((s) => s.to === pathname) || pathname === "/free-hosting";
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link className="logo" to="/" aria-label="WispHosting home">
          <img src={logo} alt="WispHosting" width={197} height={30} />
        </Link>
        <nav className="nav" aria-label="Main">
          <Link to="/" activeOptions={{ exact: true, includeHash: false }} activeProps={on}>
            Home
          </Link>
          <div className="menu">
            <Link to="/" hash="services" className={inService ? "on" : ""} aria-haspopup="true">
              Services
              <ChevronDown className="chev" aria-hidden="true" />
            </Link>
            <div className="menu-list">
              {services.map((s) => (
                <Link key={s.to} to={s.to} activeProps={on} onClick={close}>
                  {s.name}
                </Link>
              ))}
              <Link to="/free-hosting" activeProps={on} onClick={close}>
                Free Hosting
              </Link>
            </div>
          </div>
          <Link to="/questions" activeProps={on}>
            Questions
          </Link>
          <Link to="/policy" activeProps={on}>
            Policy
          </Link>
        </nav>
        <DiscordButton />
      </div>
      <nav className="nav-mobile" aria-label="Pages">
        <Link to="/" activeOptions={{ exact: true, includeHash: false }} activeProps={on}>
          Home
        </Link>
        <Link to="/minecraft" activeProps={on}>
          Minecraft
        </Link>
        <Link to="/vps" activeProps={on}>
          VPS
        </Link>
        <Link to="/application-hosting" activeProps={on}>
          Apps
        </Link>
        <Link to="/free-hosting" activeProps={on}>
          Free
        </Link>
        <Link to="/questions" activeProps={on}>
          Questions
        </Link>
        <Link to="/policy" activeProps={on}>
          Policy
        </Link>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <span className="logo">
              <img src={logo} alt="WispHosting" width={197} height={30} loading="lazy" />
            </span>
            <p className="about">
              Minecraft servers, AMD EPYC VPS and application hosting. We handle the hardware. The 3
              a.m. creeper explosion is still on you.
            </p>
            <DiscordButton className="pill-outline">discord.gg/wisphosting</DiscordButton>
          </div>
          <nav aria-label="Footer">
            <div>
              <h2>Services</h2>
              <ul>
                {services.map((s) => (
                  <li key={s.to}>
                    <Link to={s.to}>{s.name}</Link>
                  </li>
                ))}
                <li>
                  <Link to="/free-hosting">Free Hosting</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2>Company</h2>
              <ul>
                <li>
                  <a href={STATUS_URL} target="_blank" rel="noopener">
                    Status
                  </a>
                </li>
                <li>
                  <a href={TRUSTPILOT_URL} target="_blank" rel="noopener">
                    Trustpilot
                  </a>
                </li>
                <li>
                  <Link to="/questions">Questions</Link>
                </li>
                <li>
                  <Link to="/policy">Policy</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2>Locations</h2>
              <ul>
                {locations.map((l) => (
                  <li key={l.city} className="text-[15px] text-muted-foreground">
                    {l.city}, {l.country}
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
        <p className="copyright">© 2027 WispHosting. All rights reserved.</p>
      </div>
    </footer>
  );
}

export function Price({ amount }: { amount: number }) {
  return (
    <>
      <p className="price" aria-label={`${formatInr(amount)} per month`}>
        <sup aria-hidden="true">₹</sup>
        <b aria-hidden="true" data-count>{amount.toLocaleString("en-IN")}</b>
      </p>
      <p className="per">Per month</p>
    </>
  );
}

export function PlanCard({ plan, cta = "Order on Discord" }: { plan: Plan; cta?: string }) {
  return (
    <article className={`card${plan.badge ? " featured" : ""}`}>
      {plan.badge ? <p className="tag tag-best">{plan.badge}</p> : null}
      <h3>{plan.name}</h3>
      <p className="sub">{plan.sub}</p>
      <Price amount={plan.price} />
      <p className="plan-loc">
        <Flag code={plan.location.code} />
        {plan.location.label}
      </p>
      <ul className="checks">
        {plan.features.map((f) => (
          <li key={f}>
            <Check aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>
      <DiscordButton className="pill-quiet pill-block" label={`${cta}: ${plan.name}`}>
        {cta}
      </DiscordButton>
    </article>
  );
}

export function PageHero({
  title,
  lead,
  art,
  blend = false,
}: {
  title: string;
  lead: string;
  art?: string;
  blend?: boolean;
}) {
  return (
    <section className="hero">
      <div className={`wrap hero-grid page${art ? "" : " solo"}`}>
        <div>
          <h1>{title}</h1>
          <p className={`hero-lead${art ? "" : " wide"}`}>{lead}</p>
        </div>
        {art ? (
          <div className="hero-art small">
            <Art className={`art${blend ? " blend" : ""}`} src={art} />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function Plans({ title, plans }: { title: string; plans: Plan[] }) {
  return (
    <section className="section ruled">
      <div className="wrap">
        <div className="section-head">
          <h2>{title}</h2>
          <p className="lead">All prices are in Indian Rupees, per month.</p>
        </div>
        <div className="grid-cards three">
          {plans.map((p) => (
            <PlanCard key={p.name} plan={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Highlights() {
  return (
    <ul className="highlights" aria-label="Free Hosting highlights">
      {freeHighlights.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function FreeCardBody({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <>
      <img src={giftPattern} alt="" width={1904} height={816} loading="lazy" />
      <div className="free-card-body">
        <h3>{title}</h3>
        <p>{text}</p>
        {children}
      </div>
    </>
  );
}

export function Facts({
  title,
  items,
  three = false,
}: {
  title: string;
  items: [string, string][];
  three?: boolean;
}) {
  return (
    <section className="section ruled">
      <div className="wrap">
        <h2>{title}</h2>
        <div className={`facts${three ? " three" : ""}`}>
          {items.map(([h, p]) => (
            <div className="fact" key={h}>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Locations() {
  return (
    <section className="section ruled" id="locations">
      <div className="wrap locations-split">
        <div>
          <h2>Datacenter locations</h2>
          <p className="lead">WispHosting runs from two datacenters. {locationSummary}</p>
        <ul className="locations">
          {locations.map((l) => (
            <li className="location" key={l.city}>
              <Flag code={l.code} className="flag-bg" />
              <MapPin className="pin" aria-hidden="true" />
              <div>
                <h3>{l.city}</h3>
                <p>{l.country}</p>
              </div>
            </li>
          ))}
        </ul>
        </div>
        <Art
          className="art globe"
          src={globe}
          label="Globe showing the link between the Mumbai and Virginia datacenters"
        />
      </div>
    </section>
  );
}

const SCORES: { who: string; cpu: string; score: number; ours?: true }[] = [
  { who: "WispHosting", cpu: "AMD EPYC 7000 Series", score: 84591, ours: true },
  { who: "Competitors", cpu: "AMD EPYC 7C13", score: 76392 },
  { who: "Competitors", cpu: "AMD EPYC 7542", score: 45020 },
];

export function Bench() {
  return (
    <section className="section ruled">
      <div className="wrap split">
        <div>
          <h2>How our processors stack up</h2>
          <p className="lead">
            Our Minecraft servers and VPS plans run on the AMD EPYC 7000 Series. Here are its scores
            next to what competitors use. We brought receipts.
          </p>
        </div>
        <div className="bench">
          <svg
            className="star"
            viewBox="-104 -112 208 208"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="0,-106 22.5,-36.9 -22.5,-36.9" />
            <polygon points="-95.1,-30.9 95.1,-30.9 -58.8,80.9 -36.3,11.8" />
            <polygon points="39.8,16.7 62.3,85.8 3.5,43.1" />
          </svg>
          <ul>
            {SCORES.map((s) => (
              <li key={s.cpu} className={s.ours ? "ours" : ""}>
                <div>
                  <p className="who">{s.who}</p>
                  <p className="cpu">{s.cpu}</p>
                </div>
                <p className="score" data-count>{s.score.toLocaleString("en-US")}</p>
                <div className="bar" aria-hidden="true">
                  <i style={{ width: `${((s.score / 84591) * 100).toFixed(1)}%` }} />
                </div>
              </li>
            ))}
          </ul>
          <p className="note">Averages published by PassMark.</p>
        </div>
      </div>
    </section>
  );
}

const ORDER_STEPS: [string, string][] = [
  ["Pick a plan", "Choose Minecraft, VPS or Application Hosting, then press Order on Discord."],
  ["Join our Discord", "Your ticket is linked to your Discord account, so we know it's you."],
  [
    "Open a purchase ticket",
    "We reply there and set up your service. You practice looking patient.",
  ],
];

export function Steps({ steps, stack = false }: { steps: [string, string][]; stack?: boolean }) {
  return (
    <ol className={`steps${stack ? " stack" : ""}`}>
      {steps.map(([h, p], i) => (
        <li key={h}>
          <span className="num">{i + 1}</span>
          <h3>{h}</h3>
          <p>{p}</p>
        </li>
      ))}
    </ol>
  );
}

export function HowToOrder() {
  return (
    <section className="section ruled" id="order">
      <div className="wrap split order">
        <div>
          <h2>How to order</h2>
          <p className="lead">
            Every order goes through a ticket on our Discord. No carrier pigeons.
          </p>
          <DiscordButton className="pill-primary mt" />
        </div>
        <Steps steps={ORDER_STEPS} />
      </div>
    </section>
  );
}
