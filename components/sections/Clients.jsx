import Image from "next/image";
import { site } from "@/content/site";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/ui/Reveal";
import { visibleLogos } from "@/content/derive";

// IMPORTANT: get written permission from each client before showing their logo.

function LogoItem({ item, label }) {
  if (item.logo) {
    // Logo mark on a white tile (so dark marks read in both themes) + company name.
    return (
      <div className="flex items-center gap-4">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-btn bg-white p-2 shadow-[0_0_0_1px_var(--color-line)] md:size-16">
          <Image src={item.logo} alt="" width={64} height={64} className="size-full object-contain" />
        </span>
        <span className="text-[15px] font-medium whitespace-nowrap text-fg/85 md:text-[16px]">{item.name}</span>
      </div>
    );
  }
  // Development-only placeholder wordmark box.
  return (
    <div className="flex h-16 w-44 flex-col items-center justify-center rounded-btn border border-dashed border-line-strong bg-fg/[0.03] text-center">
      <span className="font-mono text-[11px] tracking-[0.14em] text-mute uppercase">{label}</span>
      <span className="mt-1 text-[12px] text-mute/80">{item.placeholder}</span>
    </div>
  );
}

export default function Clients() {
  const { clients } = site;
  const logos = visibleLogos();
  if (!logos.length) return null;

  return (
    <section id="clients" aria-labelledby="clients-title" className="tone-alt relative border-t border-line bg-bg py-24 md:py-32">
      <Container>
        <SectionHeader id="clients-title" title={clients.title} intro={clients.subline} />
      </Container>

      <Reveal className="mt-14 md:mt-16">
        {logos.length >= 3 ? (
          <>
            <div className="motion-reduce:hidden">
              <Marquee duration={40}>
                {/* repeat so one copy of the track is wider than a 1920px screen */}
                {[...logos, ...logos].map((item, i) => (
                  <div key={i} className="px-6 md:px-10">
                    <LogoItem item={item} label={clients.placeholderLabel} />
                  </div>
                ))}
              </Marquee>
            </div>
            <Container className="hidden motion-reduce:block">
              <ul className="flex flex-wrap justify-center gap-x-10 gap-y-6">
                {logos.map((item, i) => (
                  <li key={i}>
                    <LogoItem item={item} label={clients.placeholderLabel} />
                  </li>
                ))}
              </ul>
            </Container>
          </>
        ) : (
          <Container>
            <ul className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
              {logos.map((item, i) => (
                <li key={i}>
                  <LogoItem item={item} label={clients.placeholderLabel} />
                </li>
              ))}
            </ul>
          </Container>
        )}
      </Reveal>
    </section>
  );
}
