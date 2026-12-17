import { createFileRoute } from "@tanstack/react-router";

import art from "@/assets/a3.webp";
import { Bench, Facts, HowToOrder, Locations, PageHero, Plans } from "@/components/site";
import { formatInr, lowestPrice, vpsPlans } from "@/lib/plans";
import { seo, serviceData } from "@/lib/seo";

export const Route = createFileRoute("/vps")({
  head: () =>
    seo(
      `VPS Hosting from ${formatInr(lowestPrice(vpsPlans))}/mo - WispHosting`,
      "KVM VPS hosting with full root access on AMD EPYC 7000 processors. DDR4 memory, NVMe SSD disks, 1TB bandwidth and weekly automated snapshots.", "/vps", {
      crumb: "VPS Hosting",
      data: [serviceData("VPS Hosting", vpsPlans)],
    }),
  component: Vps,
});

function Vps() {
  return (
    <>
      <PageHero
        title="VPS Hosting"
        lead="KVM virtual servers with full root access on AMD EPYC 7000 processors at 3.50GHz+."
        art={art}
        blend
      />
      <Plans title="Choose your VPS" plans={vpsPlans} />
      <Facts
        title="On every VPS"
        items={[
          ["AMD EPYC 7000 @ 3.50GHz+", "Every plan runs on AMD EPYC 7000 series vCPUs."],
          ["DDR4 @ 3200MHz", "DDR4 memory at 3200MHz on every plan."],
          ["NVMe SSD disks", "Every VPS is stored on NVMe SSD disks."],
          ["1TB bandwidth", "1TB of bandwidth included each month."],
          ["480Mbps uplink", "480Mbps up and down."],
          ["Full root access", "You have root access to your server."],
          ["KVM virtualization", "Each VPS runs on KVM."],
          [
            "Weekly automated snapshots",
            "A snapshot of your VPS is taken automatically every week.",
          ],
        ]}
      />
      <Locations />
      <Bench />
      <HowToOrder />
    </>
  );
}
