import Image from "next/image";
import glowBottom from "@/assets/glow-bottom.svg";
import glowTop from "@/assets/glow-top.svg";
import photo from "@/assets/photo.jpg";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Header } from "@/components/Header";
import { Photo } from "@/components/Photo";
import { SectionLabel } from "@/components/SectionLabel";
import { WorkItem } from "@/components/WorkItem";

const navLinks = [
  { label: "Work", href: "#cases" },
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
        <Header items={navLinks} />

        <main className="flex flex-col gap-10 xl:mt-6">
          <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between xl:gap-8">
            <div className="flex shrink-0 flex-col items-start gap-8">
              <Badge>Open to full-time roles · Remote or hybrid in Poland</Badge>
              <h1 className="flex flex-col gap-4 font-display text-display uppercase md:gap-8">
                <span>Product </span>
                <span>
                  Designer<span className="text-accent">.</span>
                </span>
              </h1>
            </div>
            <div className="w-full max-w-media">
              <Photo
                src={photo}
                alt="Anastasiia Romashchenko"
                position="50% 55%"
                preload
                sizes="(min-width: 640px) 572px, 100vw"
              />
            </div>
          </div>

          <div className="flex flex-col gap-10 xl:flex-row xl:items-start xl:justify-between xl:gap-8">
            <div className="flex max-w-intro flex-col items-start gap-8">
              <p className="text-lead text-ink-muted">
                Focused on{" "}
                <strong className="font-semibold text-ink">e-commerce and mobile</strong>. I design
                the path from the first click to the purchase — and the everyday flows people come
                back to.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button href="#cases" variant="primary" size="lg">
                  View case studies
                </Button>
                <Button href="#contact" size="lg">
                  Get in touch
                </Button>
              </div>
            </div>
            <section id="cases" className="flex w-full max-w-media flex-col gap-2 xl:shrink-0">
              <SectionLabel>Selected work</SectionLabel>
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
