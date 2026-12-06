import { BoltOutline18, ChartLineOutline18, Grid2x2Outline18, LinkOutline18, SparkleOutline18, UserOutline18 } from "../components/icons";
import type { IconType } from "../components/ui";

export const customerLogos: Array<{ name: string; icon: IconType }> = [
  { name: "northwind", icon: BoltOutline18 },
  { name: "Lumenfield", icon: SparkleOutline18 },
  { name: "VERTEXA", icon: Grid2x2Outline18 },
  { name: "strataline", icon: ChartLineOutline18 },
  { name: "Halcyon", icon: UserOutline18 },
  { name: "ordo.", icon: LinkOutline18 },
];

function LogoRow({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-16 pr-16 lg:gap-[95px] lg:pr-[95px]">
      {customerLogos.map(({ name, icon: Icon }) => (
        <li key={name} className="flex items-center gap-2 text-body opacity-55 transition-opacity duration-300 hover:opacity-100">
          <Icon width={22} height={22} aria-hidden="true" />
          <span className="text-[22px] font-semibold tracking-[-0.03em] whitespace-nowrap">{name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function LogoStrip() {
  return (
    <section aria-label="Customers" className="bg-white pt-12 pb-[72px]">
      <div className="container-x flex flex-col items-center gap-7">
        <p className="text-center text-[15px] font-medium text-muted">Trusted by 4,000+ operations teams at fast-growing companies</p>
        <div className="marquee marquee-mask w-full overflow-hidden">
          <div className="marquee-track flex w-max">
            <LogoRow />
            <LogoRow hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
