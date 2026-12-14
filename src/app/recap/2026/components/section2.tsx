"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  {
    title: "สายกิน & เมนูเด็ดรอบดึก",
    description:
      "จากมื้อจริงจังอย่างบูตะด้ง สุกี้แห้ง และไก่ทอดผักชุบแป้งทอด ไปจนถึงไลฟ์เมมเบอร์ชิลๆ ที่นั่งหม่ำสุกี้น้ำดำญี่ปุ่น ชิมเมนูใหม่ Mos Burger หรือโซ้ยพิซซ่ากับแตงโมญี่ปุ่นยามดึก—ไม่ว่าจะไลฟ์ไหนก็ทำเอาคนดูหิวตามกันตลอดทั้งปี",
    polaroid: [
      {
        from: {
          x: 128,
          y: 140,
          rotateZ: -90,
        },
        to: {
          x: 75,
          y: 42,
          rotateZ: 6,
        },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260909-qkSx1sJfkIo-live-995.jpg",
        aspect: "square",
        scale: 0.9,
      },
      {
        from: {
          x: 128,
          y: 140,
          rotateZ: -44,
        },
        to: {
          x: 46,
          y: 58,
          rotateZ: -18,
        },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20261207-ttaLqvDndLo-live-804.jpg",
        aspect: "square",
        scale: 1.3,
      },
    ],
  },
  {
    title: "เพลงคัฟเวอร์ & อีเวนต์ชุดเมด",
    description:
      "เปิดปีด้วยผลงานคัฟเวอร์ Daughter of Evil เวอร์ชันไทยพร้อมเซ็ตกูดส์ The Tyrant Princess Choux Cream 悪のシュー ตามด้วยเพลงสั้นน่ารักๆ อย่าง องค์หญิงปิ๊ใหญ่ และ たぬきだもん แถมยังมีโมเมนต์ชุดเมดที่ทุกคนรอคอย ทั้งเปิดกล้องเขียนชื่อบนข้าวห่อไข่และชุดเมดไซซ์ใหญ่สุดรุ่มร่าม",
    polaroid: [
      {
        from: {
          x: 128,
          y: 48,
          rotateZ: -90,
        },
        to: {
          x: 82,
          y: 72,
          rotateZ: -3,
        },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260624-Z-RXhmWdHH0-live-0.jpg",
        aspect: "square",
        scale: 0.9,
      },
      {
        from: {
          x: 128,
          y: -16,
          rotateZ: -44,
        },
        to: {
          x: 56,
          y: 40,
          rotateZ: -6,
        },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260414-aJpBj\_cTgoI-vid-237.jpg",
        aspect: "video",
        scale: 2,
      },
      {
        from: {
          x: 128,
          y: 49,
          rotateZ: -44,
        },
        to: {
          x: 32,
          y: 66,
          rotateZ: 5,
        },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260110-sJGtTP-IT5c-vid-1865.jpg",
        aspect: "video",
        scale: 1.2,
      },
    ],
  },
  {
    title: "เกม จังหวะ & งานศิลปะของมีมี่",
    description:
      "ครบทุกรสทั้งเกมจังหวะที่เล่น OSU! lazer Mania กับมีมี่จนถึงตี 1 เปิดกล้องตีกลอง Taiko no Tatsujin ลุยเกมหลอน In a Bit of Tales และ It Takes Two (#ChouxBitsTime) ปิดท้ายด้วยความภูมิใจจากการปั้นกระทงใน Puni The Florist จนคว้ารางวัลประกวดลอยกระทงของ GiTEM",
    polaroid: [
      {
        from: {
          x: 128,
          y: 48,
          rotateZ: 90,
        },
        to: {
          x: 82,
          y: 72,
          rotateZ: -3,
        },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20261009-BCy8eNiu314-live-1490.jpg",
        aspect: "square",
        scale: 0.9,
      },
      {
        from: {
          x: 128,
          y: 96,
          rotateZ: -44,
        },
        to: {
          x: 47,
          y: 40,
          rotateZ: -3,
        },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260315-eAFCSI3KAuI-live-133.jpg",
        aspect: "square",
        scale: 1.3,
      },
      {
        from: {
          x: 128,
          y: 73,
          rotateZ: -44,
        },
        to: {
          x: 60,
          y: 77,
          rotateZ: 5,
        },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260913-4F4-eB5_EAQ-live-1280.jpg",
        aspect: "video",
        scale: 1.2,
      },
      {
        from: {
          x: 128,
          y: 56,
          rotateZ: -44,
        },
        to: {
          x: 27,
          y: 57,
          rotateZ: 23,
        },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260708-Q-3bB1OsAYo-live-240.jpg",
        aspect: "video",
        scale: 0.9,
      },
    ],
  },
];

export function Section2() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const sections = gsap.utils.toArray<HTMLElement>(".section2-item");
      sections.forEach((section) => {
        const titleEl = section.querySelector<HTMLElement>(".section2-title");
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

        const descEl = section.querySelector<HTMLElement>(".section2-desc");
        if (descEl) {
          gsap.fromTo(
            descEl,
            { y: 128 },
            {
              y: -128,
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

        const polaroids =
          section.querySelectorAll<HTMLElement>(".section2-polaroid");
        polaroids.forEach((el, pi) => {
          const fromX = Number(el.dataset.fromX ?? 120);
          const toX = Number(el.dataset.toX ?? 50);
          const fromY = Number(el.dataset.fromY ?? 140);
          const toY = Number(el.dataset.toY ?? 50);
          const fromRotate = Number(el.dataset.fromRotate ?? 32);
          const toRotate = Number(el.dataset.toRotate ?? 0);
          const targetScale = Number(el.dataset.scale ?? 1);

          gsap.fromTo(
            el,
            {
              left: `${fromX}%`,
              top: `${fromY}%`,
              xPercent: -50,
              yPercent: -50,
              rotation: fromRotate,
              scale: targetScale * 0.9,
              opacity: 0,
            },
            {
              left: `${toX}%`,
              top: `${toY}%`,
              xPercent: -50,
              yPercent: -50,
              rotation: toRotate,
              scale: targetScale,
              opacity: 1,
              duration: 1.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: section,
                start: "top 95%",
                end: "bottom 40%",
                scrub: 1.4,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      });
      ScrollTrigger.refresh();
    },
    { scope: containerRef, dependencies: [SECTIONS], revertOnUpdate: true },
  );

  return (
    <div ref={containerRef}>
      <h3 className="mx-auto text-center mt-[67vh] text-7xl">
        อารมณ์ที่แตกต่างกัน
        <br />
        ในไตรมาสที่ 3 ของปีนี้
      </h3>
      {SECTIONS.map((c, i) => (
        <section
          key={i}
          className="section2-item relative w-dvw h-dvh flex p-6 items-center justify-center gap-6 overflow-x-clip"
          style={{
            marginTop: `${31 - i}vh`,
            marginBottom: `${31 - i}vh`,
          }}
        >
          <div className="min-w-0 flex-2 flex flex-col gap-6">
            <h1 className="section2-title text-6xl will-change-transform">
              {c.title}
            </h1>
            <span className="section2-desc text-lg block will-change-transform">
              {c.description}
            </span>
          </div>
          <div className="relative w-full h-full min-w-0 flex-3 rounded-xl overflow-visible">
            {c.polaroid.map((p, pi) => (
              <div
                key={pi}
                className="section2-polaroid absolute w-56 sm:w-64 bg-white shadow-black/30 p-3 pb-9 shadow-[0px_0px_48px] will-change-transform"
                data-from-rotate={p.from.rotateZ}
                data-from-x={p.from.x}
                data-from-y={p.from.y}
                data-scale={p.scale}
                data-to-rotate={p.to.rotateZ}
                data-to-x={p.to.x}
                data-to-y={p.to.y}
                style={{
                  left: `${p.to.x}%`,
                  top: `${p.to.y}%`,
                }}
              >
                <div
                  className={`w-full bg-zinc-900 overflow-hidden ${
                    p.aspect === "square" ? "aspect-square" : "aspect-video"
                  }`}
                >
                  {p.image && (
                    <img
                      alt={`${c.title} ${pi + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      src={p.image}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
