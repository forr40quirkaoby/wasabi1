import { createFileRoute, Link } from "@tanstack/react-router";

import art from "@/assets/a2.webp";
import { Facts, HowToOrder, Locations, PageHero, Plans } from "@/components/site";
import { formatInr, freeSummary, lowestPrice, minecraftPlans } from "@/lib/plans";
import { seo, serviceData } from "@/lib/seo";

export const Route = createFileRoute("/minecraft")({
  head: () =>
    seo(
      `Minecraft Hosting from ${formatInr(lowestPrice(minecraftPlans))}/mo - WispHosting`,
      "Minecraft hosting with NVMe SSD storage, Standard DDoS Protection and the Wisp Premium Panel on every plan.", "/minecraft", {
      crumb: "Minecraft Hosting",
      data: [serviceData("Minecraft Hosting", minecraftPlans)],
    }),
  component: Minecraft,
});

function Minecraft() {
  return (
    <>
      <PageHero
        title="Minecraft Hosting"
        lead="Minecraft servers with Standard DDoS Protection and the Wisp Premium Panel included on every plan."
        art={art}
      />
      <Plans title="Choose your Minecraft plan" plans={minecraftPlans} />
      <section className="section ruled">
        <div className="wrap">
          <h2>Want to try it first?</h2>
          <p className="lead">
            The free plan gives you {freeSummary} at {formatInr(0)}.{" "}
            <Link className="text-link" to="/free-hosting">
              See free Minecraft hosting
            </Link>
          </p>
        </div>
      </section>
      <Facts
        title="On every Minecraft plan"
        items={[
          [
            "CPU",
            "AMD EPYC 7000 Series processors, from 150% on Haste up to 400% on Hero.",
          ],
          ["NVMe SSD storage", "Every server is stored on NVMe SSD disks."],
          ["Standard DDoS Protection", "Included with every server."],
          ["Wisp Premium Panel", "Manage your server from the Wisp Premium Panel."],
        ]}
      />
      <Locations />
      <HowToOrder />
    </>
  );
}
