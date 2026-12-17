import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import artHome from "@/assets/a1.webp";
import {
  Art,
  Bench,
  DiscordButton,
  Facts,
  FreeCardBody,
  Highlights,
  HowToOrder,
  Locations,
  Price,
} from "@/components/site";
import {
  appPlans,
  formatInr,
  freeSummary,
  lowestPrice,
  minecraftPlans,
  services,
  vpsPlans,
} from "@/lib/plans";
import { seo } from "@/lib/seo";

const description = `Minecraft hosting from ${formatInr(lowestPrice(minecraftPlans))}/mo, VPS hosting on AMD EPYC from ${formatInr(lowestPrice(vpsPlans))}/mo and application hosting from ${formatInr(lowestPrice(appPlans))}/mo. Order on Discord.`;

export const Route = createFileRoute("/")({
  head: () => seo("WispHosting - Light on price. Heavy on performance.", description, "/"),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>
              <span>Light on price.</span>
              <span>Heavy on performance.</span>
            </h1>
            <p className="hero-lead">
              Minecraft servers from {formatInr(lowestPrice(minecraftPlans))} a month, AMD EPYC VPS
              from {formatInr(lowestPrice(vpsPlans))}, Node.js and Python apps from{" "}
              {formatInr(lowestPrice(appPlans))}. Pick a plan, open a ticket, and we'll set it up.
              You handle the creepers.
            </p>
            <div className="hero-cta">
              <a className="pill pill-primary" href="#services">
                See the plans
              </a>
              <DiscordButton className="pill-outline" />
            </div>
          </div>
          <div className="hero-art">
            <Art className="art blend" src={artHome} />
          </div>
        </div>
      </section>

      <section className="section ruled" id="services">
        <div className="wrap">
          <div className="section-head">
            <h2>Pick your powerhouse</h2>
            <p className="lead">Monthly prices in Indian Rupees. No treasure map required.</p>
          </div>
          <div className="grid-cards three">
            {services.map((s) => (
              <article className="card" key={s.to}>
                <h3>{s.name}</h3>
                <p className="sub">From</p>
                <Price amount={lowestPrice([...s.plans])} />
                <div className="card-foot">
                  <Link className="pill pill-quiet pill-block" to={s.to}>
                    View plans
                    <span className="sr-only"> for {s.name}</span>
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <Link
            className="free-card mt"
            to="/free-hosting"
            aria-label="Free Minecraft hosting: see the free plan"
          >
            <FreeCardBody
              title="Free Minecraft hosting"
              text={`${freeSummary}. ${formatInr(0)} a month.`}
            >
              <Highlights />
              <span className="pill pill-white">See the free plan</span>
            </FreeCardBody>
          </Link>
        </div>
      </section>

      <Facts
        title="What you get"
        items={[
          [
            "Standard DDoS Protection",
            "Included with every Minecraft server. Because not every visitor brings cake.",
          ],
          [
            "Wisp Premium Panel",
            "Run your Minecraft server from one panel, not seventeen mystery tabs.",
          ],
          ["AMD EPYC", "The 3.50GHz+ muscle behind every VPS."],
          [
            "Node.js and Python",
            "Application Hosting runs your bot, API or site on either runtime.",
          ],
        ]}
      />
      <Locations />
      <Bench />
      <HowToOrder />
    </>
  );
}
