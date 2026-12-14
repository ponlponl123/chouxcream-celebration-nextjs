"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import DriftWall from "@/components/DriftWall";

gsap.registerPlugin(ScrollTrigger);

const items = [
  {
    image: "https://picsum.photos/id/1015/600/400",
    title: "Peaks",
    href: "https://example.com/one",
  },
  {
    image: "https://picsum.photos/id/1025/600/400",
    title: "Pup",
    href: "https://example.com/two",
  },
  {
    image: "https://picsum.photos/id/1039/600/400",
    title: "Falls",
    href: "https://example.com/three",
  },
];

export function Section6() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const titleEl = section.querySelector<HTMLElement>(".section6-title");
      if (titleEl) {
        gsap.fromTo(
          titleEl,
          { y: 164 },
          {
            y: -164,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      const descEl = section.querySelector<HTMLElement>(".section6-desc");
      if (descEl) {
        gsap.fromTo(
          descEl,
          { y: 120 },
          {
            y: -120,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      ScrollTrigger.refresh();
    },
    { scope: sectionRef, revertOnUpdate: true },
  );

  return (
    <section
      ref={sectionRef}
      className="w-dvw h-dvh flex p-16 items-center justify-center gap-6 relative"
    >
      <div className="absolute inset-0 mask-t-from-0 mask-b-from-0">
        <DriftWall
          columns={11}
          depth={120}
          dim={0.55}
          direction="up"
          fade={0.6}
          gap={18}
          grayscale={false}
          items={items}
          lift={64}
          overlayColor="#060010"
          parallax={0.6}
          pauseOnHover={false}
          perspective={1200}
          radius={14}
          roll={0}
          speed={42}
          tileHeight={132}
          tileWidth={212}
          tilt={16}
          turn={-14}
          variance={0.45}
        />
      </div>
      <div className="w-full h-full min-w-0 flex-3 bg-muted rounded-xl" />
      <div className="min-w-0 flex-2 flex flex-col gap-6">
        <h1 className="section6-title text-6xl will-change-transform">
          ไฮไลท์ยอดนิยมประจำปี 2026 ตามจำนวนการดู
        </h1>
        <span className="section6-desc text-lg block will-change-transform">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolores
          ipsum totam necessitatibus eius, qui blanditiis dolorum aliquam rerum
          harum aliquid, eum placeat ea exercitationem iusto culpa quasi dolore
          nulla. Dignissimos.
        </span>
      </div>
    </section>
  );
}
