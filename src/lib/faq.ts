import {
  appPlans,
  formatInr,
  freePlan,
  freeSummary,
  locationList,
  locationSummary,
  lowestPrice,
  minecraftPlans,
  vpsPlans,
  type Plan,
} from "./plans";

const short = (p: Plan) => p.name.replace("Wisp ", "");
const priceList = (plans: Plan[]) => plans.map((p) => `${p.name} ${formatInr(p.price)}`).join(", ");
const mcFrom = formatInr(lowestPrice(minecraftPlans));
const vpsFrom = formatInr(lowestPrice(vpsPlans));
const appFrom = formatInr(lowestPrice(appPlans));
export const FAQ: [string, string][] = [
  [
    "What are the free Minecraft hosting highlights?",
    `The free plan lists ${freeSummary}, plus 24/7 - Sleeping Servers, at ${formatInr(0)} a month.`,
  ],
  [
    "Why choose WispHosting?",
    `You get strong specs at a low monthly price. Minecraft hosting starts at ${mcFrom} with 4GB RAM and the Wisp Premium Panel, VPS hosting starts at ${vpsFrom} with 2 vCPU, 8GB DDR4 memory, KVM virtualization and full root access, and application hosting for Node.js and Python starts at ${appFrom}. Our Minecraft and VPS services run on AMD EPYC 7000 Series processors, all infrastructure is protected by Standard DDoS Protection of up to 480Gbps*, and you can ask for a refund within 24 hours of purchase. Light on price, heavy on performance.`,
  ],
  [
    "What hosting does WispHosting offer?",
    `Minecraft server hosting from ${mcFrom} a month, AMD EPYC VPS hosting from ${vpsFrom} a month and application hosting for Node.js and Python from ${appFrom} a month. There is also a free Minecraft plan.`,
  ],
  [
    "Where are your datacenters?",
    `WispHosting has two datacenter locations: ${locationList}. ${locationSummary}`,
  ],
  [
    "What currency are your prices in?",
    "All prices on this site are in Indian Rupees (₹), per month.",
  ],
  [
    "Is there a free plan?",
    `Yes. The free Minecraft plan comes with ${freeSummary} and the Pterodactyl Panel. Claim it with /claim in the free-hosting channel on our Discord. See free hosting.`,
  ],
  [
    "Is WispHosting protected against DDoS attacks?",
    "Yes. All infrastructure is protected by Standard DDoS Protection of up to 480Gbps*.",
  ],
  [
    "How do I order a server from WispHosting?",
    "Pick a plan, join our Discord at discord.gg/wisphosting and open a purchase ticket. We reply there and set up your service.",
  ],
  [
    "Why do I order through Discord?",
    "Every order is handled in a ticket linked to your Discord account, so we know it's you. Renewals are handled in purchase tickets too.",
  ],
  [
    "How does billing work?",
    "All plans are billed monthly at the price shown on our site. A service that isn't renewed on time may be suspended until payment is made.",
  ],
  [
    "What is your refund policy?",
    "You can ask for a refund within 24 hours of purchase. Request it in your purchase ticket and tell us which service it is for. Later requests, and services suspended or terminated for breaking our policy, are not refunded.",
  ],
  [
    "How do I get support?",
    "Join discord.gg/wisphosting and ask us there. You can also check service status at status.wisphosting.xyz.",
  ],
  ["How much does Minecraft server hosting cost?", `Per month: ${priceList(minecraftPlans)}.`],
  [
    "What is the cheapest Minecraft server hosting plan?",
    `Haste, at ${mcFrom} a month, includes 4GB RAM, 150% CPU, 10GB NVMe SSD storage, Standard DDoS Protection and the Wisp Premium Panel. The free plan costs nothing and has ${freePlan.sub}.`,
  ],
  [
    "How much RAM can I get for my Minecraft server?",
    `Plans come with ${minecraftPlans.map((p) => `${p.sub.replace(" RAM", "")} (${short(p)})`).join(", ")} of RAM.`,
  ],
  [
    "What CPU do your Minecraft servers use?",
    "They run on AMD EPYC 7000 Series processors, with CPU limits from 150% on Haste to 400% on Hero.",
  ],
  [
    "Do your Minecraft servers have DDoS protection?",
    "Yes. Every Minecraft server includes Standard DDoS Protection of up to 480Gbps*.",
  ],
  [
    "How do I manage my Minecraft server?",
    "Every plan includes the Wisp Premium Panel, where you manage your server.",
  ],
  [
    "How much does application hosting cost?",
    `Per month: ${appPlans.map((p) => `${p.name} ${formatInr(p.price)} (${p.sub}, ${p.features[0]?.replace(/ \(.*\)/, "")}, ${p.features[1]})`).join(", ")}.`,
  ],
  [
    "Which languages does application hosting support?",
    "Node.js and Python, on every application plan.",
  ],
  ["How much does a VPS cost?", `Per month: ${priceList(vpsPlans)}.`],
  [
    "What specs do your VPS plans have?",
    `${vpsPlans.map((p) => `${p.name.replace("Wisp ", "")}: ${p.sub.replace(" · ", ", ")}, ${p.features[0]}`).join(". ")}. All use DDR4 memory at 3200MHz.`,
  ],
  [
    "What processor does your VPS hosting use?",
    "Every plan runs on AMD EPYC 7000 Series vCPUs at 3.50GHz+.",
  ],
  ["Is this KVM VPS hosting?", "Yes. Each VPS runs on KVM virtualization."],
  ["Do I get root access on my VPS?", "Yes. You have full root access to your server."],
  [
    "How much bandwidth is included with a VPS?",
    "Every plan includes 1TB of bandwidth each month, with a 480Mbps uplink up and down.",
  ],
  [
    "Is my VPS backed up?",
    "An automated snapshot is taken every week. You are still responsible for keeping your own backups.",
  ],
  [
    "Can I host a Minecraft server on a VPS?",
    "Yes. You get full root access, so you can install and manage it yourself. If you'd rather use a ready-made panel, choose a Minecraft Hosting plan.",
  ],
  [
    "What is not allowed on WispHosting servers?",
    "Unlawful use, attacks on other networks (including DDoS), malware, phishing, spam, and anything that harms other customers or our infrastructure.",
  ],
  [
    "What happens to my data if my service is terminated?",
    "Data on a terminated service may be deleted, so keep your own backups.",
  ],
];
