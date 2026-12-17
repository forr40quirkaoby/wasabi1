export const DISCORD_URL = "https://discord.gg/wisphosting";
export const STATUS_URL = "https://status.wisphosting.xyz";
export const TRUSTPILOT_URL = "https://www.trustpilot.com/review/wisphosting.xyz";

export const locations = [
  { city: "Mumbai", country: "India", code: "IN", label: "Mumbai, IN" },
  { city: "Virginia", country: "USA", code: "US", label: "Virginia, USA" },
] as const;
export type PlanLocation = (typeof locations)[number];
const [MUMBAI, VIRGINIA] = locations;

export type Plan = {
  name: string;
  sub: string;
  price: number;
  features: string[];
  location: PlanLocation;
  badge?: string;
};
type Deal = { badge: string };
const BEST_VALUE: Deal = { badge: "Best Value" };

const cpuLine = (percent: number) => {
  const cores = percent / 100;
  return `${percent}% CPU (${cores} vCPU ${cores === 1 ? "core" : "cores"})`;
};
const EPYC = "AMD EPYC 7000 @ 3.50GHz+";

export const formatInr = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

const MC_INCLUDED = ["Standard DDoS Protection", "Wisp Premium Panel"];
const mc = (
  name: string,
  ram: number,
  cpu: number,
  disk: number,
  price: number,
  deal?: Deal,
): Plan => ({
  name,
  sub: `${ram}GB RAM`,
  price,
  features: [cpuLine(cpu), `${disk}GB NVMe SSD storage`, EPYC, ...MC_INCLUDED],
  location: MUMBAI,
  ...deal,
});

export const minecraftPlans: Plan[] = [
  mc("Haste", 4, 150, 10, 149),
  mc("Strength", 6, 200, 15, 209),
  mc("Absorption", 8, 250, 20, 279, BEST_VALUE),
  mc("Resistance", 12, 300, 25, 409),
  mc("Levitation", 16, 350, 30, 549),
  mc("Hero", 24, 400, 40, 799),
];

const VPS_INCLUDED = ["DDR4 @ 3200MHz", EPYC, "1TB bandwidth", "480Mbps uplink, up and down"];
const vps = (
  name: string,
  memory: number,
  vcpu: number,
  disk: number,
  price: number,
  deal?: Deal,
): Plan => ({
  name,
  sub: `${memory}GB memory · ${vcpu} vCPU`,
  price,
  features: [`${disk}GB NVMe SSD storage`, ...VPS_INCLUDED],
  location: MUMBAI,
  ...deal,
});

export const vpsPlans: Plan[] = [
  vps("Wisp Bit", 8, 2, 32, 419),
  vps("Wisp Byte", 16, 4, 48, 669),
  vps("Wisp Kilo", 24, 4, 64, 839, BEST_VALUE),
  vps("Wisp Mega", 32, 6, 96, 1089),
  vps("Wisp Giga", 64, 8, 128, 1339),
  vps("Wisp Tera", 64, 12, 192, 1509),
];

const app = (
  name: string,
  ram: string,
  cpu: number,
  disk: number,
  price: number,
  deal?: Deal,
): Plan => ({
  name,
  sub: `${ram} RAM`,
  price,
  features: [cpuLine(cpu), `${disk}GB disk`, EPYC, "Node.js or Python"],
  location: VIRGINIA,
  ...deal,
});

export const appPlans: Plan[] = [
  app("Wisp Seed", "512MB", 25, 1, 29),
  app("Wisp Sprout", "2GB", 50, 4, 49, BEST_VALUE),
  app("Wisp Bloom", "4GB", 100, 8, 99),
];

export const freePlan: Plan = {
  name: "Wisp Free",
  sub: "4GB RAM",
  price: 0,
  location: MUMBAI,
  features: [
    "1vCore CPU",
    "5GB NVMe SSD storage",
    "24/7 - Sleeping Servers",
    "Pterodactyl Panel",
    "Manual backup slots",
    "Limited port",
    "CPU: Intel Xeon @ 2.40GHz",
  ],
};

export const freeSummary = "4GB RAM, 1vCore CPU and 5GB NVMe SSD storage";

export const freeHighlights = ["4GB RAM", "1vCore CPU", "5GB Disk", "24/7 - Sleeping Servers"];

export const locationList = locations.map((l) => `${l.city}, ${l.country}`).join(" and ");

const place = (l: PlanLocation) => `${l.city}, ${l.country}`;
export const locationSummary = `Minecraft, VPS and free servers run in ${place(MUMBAI)}. Application Hosting runs in ${place(VIRGINIA)}.`;

export const lowestPrice = (plans: Plan[]) => Math.min(...plans.map((p) => p.price));

export const services = [
  { name: "Minecraft Hosting", to: "/minecraft", plans: minecraftPlans },
  { name: "VPS Hosting", to: "/vps", plans: vpsPlans },
  { name: "Application Hosting", to: "/application-hosting", plans: appPlans },
] as const;
