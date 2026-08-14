import { SectionEyebrow } from "./Experience";
import { profile } from "../data/content";

export default function SystemStatus() {
  const embedSrc = `${profile.statusPage.replace(/\/+$/, "")}/?embed=all`;
  return (
    <section data-page className="border-t border-mute/15 bg-ink px-6 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionEyebrow index="0x0B" label="System status" />
        <div className="mt-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md">
            <h3 className="font-mono text-2xl font-bold text-paper">
              Uptime, monitored from 28 regions
            </h3>
            <p className="mt-3 text-mute">
              This site is monitored every few minutes by OpenStatus. Live outages and
              incident history are tracked below — you can check the full status page anytime.
            </p>
            <a
              href={profile.statusPage}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-block rounded-sm border border-signal bg-signal px-5 py-3 font-mono text-xs font-semibold text-ink transition hover:bg-transparent hover:text-signal"
            >
              View full status page ↗
            </a>
          </div>
          <div className="w-full max-w-xl">
            <iframe
              src={embedSrc}
              title="OpenStatus system status"
              className="h-[420px] w-full overflow-hidden rounded-sm border border-mute/20 bg-ink/60"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
