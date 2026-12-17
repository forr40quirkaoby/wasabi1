import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";

import giftBox from "@/assets/a5.webp";
import {
  DiscordButton,
  Facts,
  FreeCardBody,
  Highlights,
  Locations,
  PageHero,
  PlanCard,
  Steps,
} from "@/components/site";
import {
  formatInr,
  freePlan,
  freeSummary,
  lowestPrice,
  minecraftPlans,
  type Plan,
} from "@/lib/plans";
import { faqData, seo, serviceData } from "@/lib/seo";

export const Route = createFileRoute("/free-hosting")({
  head: () =>
    seo(
      "Free Minecraft Hosting - WispHosting",
      `A free Minecraft server with ${freeSummary} on the Pterodactyl Panel. Claim it on Discord with /claim.`, "/free-hosting", {
      crumb: "Free Hosting",
      data: [faqData(FREE_FAQ), serviceData("Free Minecraft Hosting", [freePlan])],
    }),
  component: FreeHosting,
});

const FREE_CPU = "Intel Xeon @ 2.40GHz";
const paidFrom = formatInr(lowestPrice(minecraftPlans));
const first = minecraftPlans[0];
const last = minecraftPlans.at(-1);

const paidColumn = (p: Plan | undefined) => [
  p ? `${formatInr(p.price)} a month` : "",
  p?.sub.replace(" RAM", "") ?? "",
  p?.features[0]?.replace(" CPU", "") ?? "",
  p?.features[1]?.replace(" storage", "") ?? "",
  "AMD EPYC 7000 Series",
  "Wisp Premium Panel",
];

const COMPARE_ROWS = ["Price", "RAM", "CPU limit", "Storage", "Processor", "Panel"];
const COMPARE_FREE = [
  `${formatInr(0)} a month`,
  "4GB",
  freePlan.features[0]?.replace(" CPU", "") ?? "",
  "5GB NVMe SSD",
  FREE_CPU,
  "Pterodactyl Panel",
];

const CLAIM_STEPS: [string, string][] = [
  ["Join our Discord", "The free plan is claimed from your Discord account."],
  ["Head to the free-hosting channel", "You'll find it in the WispHosting server."],
  ["Run /claim", "Type the command in that channel."],
  ["Get your server credentials", "The official WispHosting Discord bot sends them to you."],
];

const FREE_FAQ: [string, string][] = [
  [
    "Does free hosting include 24/7 - Sleeping Servers?",
    `Yes. 24/7 - Sleeping Servers is listed on the free Minecraft plan, along with ${freeSummary}.`,
  ],
  [
    "What do I get on the free plan?",
    `${freeSummary}, the Pterodactyl Panel, manual backup slots and a limited port, on ${FREE_CPU} processors.`,
  ],
  [
    "How do I claim it?",
    "Join our Discord, head to the free-hosting channel and run /claim. The official WispHosting Discord bot sends you your server credentials.",
  ],
  ["Does it cost anything?", `No. The free plan is ${formatInr(0)} a month.`],
  [
    "How do I manage my free server?",
    "Through the Pterodactyl Panel. You start, stop and configure the server there.",
  ],
  [
    "Are backups automatic?",
    "No. The free plan has manual backup slots, so you take backups yourself when you want one.",
  ],
  [
    "Where is my free server hosted?",
    `Free servers run in ${freePlan.location.city}, ${freePlan.location.country}.`,
  ],
  [
    "Can I move to a paid plan later?",
    `Yes. Paid Minecraft plans start at ${paidFrom} a month. Open a purchase ticket on our Discord.`,
  ],
];

function FreeHosting() {
  const firstCol = paidColumn(first);
  const lastCol = paidColumn(last);
  return (
    <>
      <PageHero
        title="Free Minecraft hosting"
        lead={`One free Minecraft plan: ${freeSummary}, run from the Pterodactyl Panel. It costs ${formatInr(0)} a month.`}
        art={giftBox}
      />

      <section className="section ruled">
        <div className="wrap">
          <h2>Free Hosting highlights</h2>
          <Highlights />
        </div>
      </section>

      <section className="section ruled">
        <div className="wrap split even">
          <PlanCard plan={freePlan} cta="Claim on Discord" />
          <div>
            <h2>How to claim it</h2>
            <p className="lead">Free servers are claimed on our Discord, with one command.</p>
            <div className="mt">
              <Steps stack steps={CLAIM_STEPS} />
            </div>
          </div>
        </div>
      </section>

      <Facts
        three
        title="What's in the free plan"
        items={[
          ["4GB RAM", "Memory for your server and the players on it."],
          ["1vCore CPU", `One vCore on ${FREE_CPU} processors.`],
          ["24/7 - Sleeping Servers", "Listed on the Wisp Free plan."],
          ["5GB NVMe SSD storage", "Your world and plugins are stored on NVMe SSD disks."],
          [
            "Pterodactyl Panel",
            "Start, stop and configure your server from the Pterodactyl Panel.",
          ],
          ["Manual backup slots", "Take a backup yourself whenever you want one."],
          ["Limited port", "The free plan comes with a limited port."],
        ]}
      />

      <section className="section ruled">
        <div className="wrap">
          <div className="section-head">
            <h2>Free next to paid</h2>
            <p className="lead">
              The free plan beside the smallest and largest paid Minecraft plans.{" "}
              <Link className="text-link" to="/minecraft">
                See all Minecraft Hosting plans
              </Link>
            </p>
          </div>
          <div className="compare-wrap">
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr-only">Feature</span>
                  </th>
                  <th scope="col" className="is-free">
                    {freePlan.name}
                  </th>
                  <th scope="col">{first?.name}</th>
                  <th scope="col">{last?.name}</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row, i) => (
                  <tr key={row}>
                    <th scope="row">{row}</th>
                    <td className="is-free">{COMPARE_FREE[i]}</td>
                    <td>{firstCol[i]}</td>
                    <td>{lastCol[i]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section ruled">
        <div className="wrap split order">
          <div>
            <h2>Free plan questions</h2>
            <p className="lead">
              More answers are on the{" "}
              <Link className="text-link" to="/questions">
                questions page
              </Link>
              .
            </p>
          </div>
          <div className="faq">
            {FREE_FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus aria-hidden="true" />
                </summary>
                <div className="answer">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Locations />

      <section className="section ruled">
        <div className="wrap">
          <div className="free-card">
            <FreeCardBody
              title="Claim your free server"
              text={`${freeSummary}. Join our Discord and run /claim in the free-hosting channel.`}
            >
              <DiscordButton className="pill-white">Claim on Discord</DiscordButton>
            </FreeCardBody>
          </div>
        </div>
      </section>
    </>
  );
}
