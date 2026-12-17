import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";

import { DiscordButton } from "@/components/site";
import { FAQ } from "@/lib/faq";
import { DISCORD_URL, STATUS_URL } from "@/lib/plans";
import { faqData, seo } from "@/lib/seo";

export const Route = createFileRoute("/questions")({
  head: () =>
    seo(
      "Questions - WispHosting",
      "Answers about WispHosting plans, prices in rupees, datacenter locations, ordering, billing and refunds.",
      "/questions",
      { crumb: "Questions", data: [faqData(FAQ)] },
    ),
  component: Questions,
});

const LINKS = /(discord\.gg\/wisphosting|status\.wisphosting\.xyz|See free hosting)/;

const linked = (text: string) =>
  text.split(LINKS).map((part) => {
    if (part === "See free hosting")
      return (
        <span key={part}>
          See <Link to="/free-hosting">free hosting</Link>
        </span>
      );
    const href =
      part === "discord.gg/wisphosting"
        ? DISCORD_URL
        : part === "status.wisphosting.xyz"
          ? STATUS_URL
          : null;
    return href ? (
      <a key={part} href={href} target="_blank" rel="noopener">
        {part}
      </a>
    ) : (
      part
    );
  });

function Questions() {
  return (
    <>
      <section className="faq-hero">
        <div className="wrap narrow">
          <p className="eyebrow">Questions</p>
          <h1>Asked and answered</h1>
        </div>
      </section>
      <section>
        <div className="wrap narrow">
          <div className="faq">
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>
                  {q}
                  <Plus aria-hidden="true" />
                </summary>
                <div className="answer">{linked(a)}</div>
              </details>
            ))}
          </div>
          <div className="faq-ask">
            <h2>Still have a question?</h2>
            <p className="lead">Ask us on Discord. We answer there.</p>
            <DiscordButton className="pill-primary mt" />
          </div>
        </div>
      </section>
    </>
  );
}
