import { createFileRoute } from "@tanstack/react-router";

import { DiscordButton, PageHero } from "@/components/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/policy")({
  head: () =>
    seo(
      "Policy - WispHosting",
      "Refunds, billing, acceptable use, suspension and data rules for WispHosting services.", "/policy", { crumb: "Policy" }),
  component: Policy,
});

const ROWS: [string, string[]][] = [
  [
    "Refunds",
    [
      "You can ask for a refund within 24 hours of your purchase.",
      "Request it in your purchase ticket and tell us which service it is for.",
      "Requests made more than 24 hours after purchase are not refunded.",
      "Services suspended or terminated for breaking this policy are not refunded.",
    ],
  ],
  [
    "Billing",
    [
      "All plans are billed monthly in Indian Rupees at the price shown on this site.",
      "Orders and renewals are handled in purchase tickets on our Discord.",
      "A service that is not renewed on time may be suspended until payment is made.",
    ],
  ],
  [
    "Acceptable use",
    [
      "Use your service only for lawful purposes.",
      "Do not launch, relay or take part in attacks on other networks or servers, including DDoS attacks.",
      "Do not host or send malware, phishing pages or spam.",
      "Do not use a service in a way that harms other customers or our infrastructure.",
      "Do not resell or share access in a way that breaks these rules.",
    ],
  ],
  [
    "Suspension",
    [
      "We may suspend a service that breaks this policy or has an unpaid renewal.",
      "Where we can, we will contact you first and give you the chance to fix the issue.",
      "Serious or repeated breaches may lead to termination of the service.",
    ],
  ],
  [
    "Your data",
    [
      "You are responsible for the content on your server and for keeping your own backups.",
      "Data on a terminated service may be deleted.",
    ],
  ],
  [
    "Changes to this policy",
    [
      "We may update this policy. The current version is always the one on this page.",
      "By ordering or continuing to use a service, you agree to this policy.",
    ],
  ],
];

function Policy() {
  return (
    <>
      <PageHero
        title="Policy"
        lead="The rules for ordering and using WispHosting services. If anything is unclear, ask us on Discord before you buy."
      />
      <section className="ruled">
        <div className="wrap">
          {ROWS.map(([title, items]) => (
            <div className="policy-row" key={title}>
              <h2>{title}</h2>
              <ul>
                {items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="policy-ask">
            <h2>Questions about this policy?</h2>
            <DiscordButton className="pill-primary mt">Ask on Discord</DiscordButton>
          </div>
        </div>
      </section>
    </>
  );
}
