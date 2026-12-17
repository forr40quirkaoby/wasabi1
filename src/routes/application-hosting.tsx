import { createFileRoute } from "@tanstack/react-router";

import art from "@/assets/a4.webp";
import { Facts, HowToOrder, Locations, PageHero, Plans } from "@/components/site";
import { appPlans, formatInr, lowestPrice } from "@/lib/plans";
import { seo, serviceData } from "@/lib/seo";

const home = appPlans[0]?.location;
const homeName = home ? `${home.city}, ${home.country}` : "";

export const Route = createFileRoute("/application-hosting")({
  head: () =>
    seo(
      `Application Hosting from ${formatInr(lowestPrice(appPlans))}/mo - WispHosting`,
      `Node.js and Python application hosting from ${formatInr(lowestPrice(appPlans))} a month, hosted in ${homeName}.`, "/application-hosting", {
      crumb: "Application Hosting",
      data: [serviceData("Application Hosting", appPlans)],
    }),
  component: ApplicationHosting,
});

function ApplicationHosting() {
  return (
    <>
      <PageHero
        title="Application Hosting"
        lead="Hosting for Node.js and Python apps. Bots, APIs and small sites, on a plan sized to what they use."
        art={art}
        blend
      />
      <Plans title="Choose your application plan" plans={appPlans} />
      <Facts
        title="On every application plan"
        items={[
          ["Node.js", "Run your Node.js app on any plan."],
          ["Python", "Run your Python app on any plan."],
          ["Sized by use", "From 512MB RAM and 25% CPU up to 4GB RAM and 100% CPU."],
          [homeName, `Application Hosting runs from our ${home?.city ?? ""} datacenter.`],
        ]}
      />
      <Locations />
      <HowToOrder />
    </>
  );
}
