import Image from "next/image";
import glowBottom from "@/assets/glow-bottom.svg";
import glowTop from "@/assets/glow-top.svg";
import photo from "@/assets/photo.jpg";
import { Button } from "@/components/Button";
import { WorkItem } from "@/components/WorkItem";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "CV", href: "#cv" },
];

const work = [
  { number: "01", title: "Old Lion Publishing", meta: "Web · E-commerce" },
  { number: "02", title: "Fitness tracker", meta: "iOS + Apple Watch" },
  { number: "03", title: "Lviv Croissants", meta: "Website redesign" },
];

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 mx-auto max-w-page">
        <Image src={glowTop} alt="" unoptimized className="glow-top max-w-none" />
        <Image src={glowBottom} alt="" unoptimized className="glow-bottom max-w-none" />
      </div>

      <div className="mx-auto flex max-w-page flex-col gap-12 px-6 py-8 md:px-20 md:py-18">
        <header className="flex flex-wrap items-center justify-between gap-6">
          <a href="#" className="font-display text-heading font-bold">
            AR<span className="text-accent">.</span>
          </a>
          <nav className="order-last w-full lg:order-0 lg:w-auto">
            <ul className="flex gap-6 text-label font-medium md:gap-10 md:text-body">
              {navLinks.map((link, index) => (
                <li key={link.label}>
                  <a href={link.href} className={index === 0 ? "text-ink" : "text-ink-muted"}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-6">
            {/* PL та UA поки не клікаються: перекладів ще немає */}
            <ul
              aria-label="Language"
              className="flex gap-4 text-label leading-normal font-semibold tracking-lang text-ink-muted"
            >
              <li aria-current="true" className="text-accent underline">
                EN
              </li>
              <li>PL</li>
              <li>UA</li>
            </ul>
            <Button href="#contact">Let’s talk</Button>
          </div>
        </header>

        <main className="flex flex-col gap-10 xl:mt-6">
          <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between xl:gap-8">
            <div className="flex shrink-0 flex-col items-start gap-8">
              <p className="rounded-control border border-line bg-surface px-4 py-2 text-caption font-medium">
                Open to full-time roles · Remote or hybrid in Poland
              </p>
              <h1 className="flex flex-col gap-4 font-display text-display uppercase md:gap-8">
                <span>Product </span>
                <span>
                  Designer<span className="text-accent">.</span>
                </span>
              </h1>
            </div>
            <div className="relative aspect-photo w-full max-w-media overflow-hidden rounded-card shadow-photo">
              <Image
                src={photo}
                alt="Anastasiia Romashchenko"
                fill
                preload
                sizes="(min-width: 640px) 572px, 100vw"
                className="object-cover"
                style={{ objectPosition: "50% 55%" }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between xl:gap-8">
            <div className="flex max-w-intro flex-col items-start gap-8">
              <p className="text-label leading-normal text-ink-muted md:text-body">
                Focused on{" "}
                <strong className="font-semibold text-ink">e-commerce and mobile</strong>. I design
                the path from the first click to the purchase — and the everyday flows people come
                back to.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button href="#work" variant="primary">
                  View case studies
                </Button>
                <Button href="#cv">Download CV</Button>
              </div>
            </div>
            <section id="work" className="flex w-full max-w-media flex-col gap-2 xl:shrink-0">
              <h2 className="text-caption font-bold tracking-label text-ink-muted uppercase">
                Selected work
              </h2>
              <ul className="flex flex-col gap-2">
                {work.map((item) => (
                  <WorkItem key={item.number} {...item} />
                ))}
              </ul>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
