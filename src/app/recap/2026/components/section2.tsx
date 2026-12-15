"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { animateTextParallax } from "@/lib/gsap-parallax";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  {
    title: "เปิดโหมดเจ้าหญิง เกมหัวร้อน & ก้าวใหม่ #EchoriaECR",
    description:
      "เริ่มต้นปีด้วยมู้ดสุดแสบจากเพลงคัฟเวอร์ 'เจ้าหญิงทรราช (Daughter Of Evil)' และไลฟ์ RolePlay เจ้าหญิงสาย S ก่อนจะขยับมาใช้แท็ก #EchoriaECR ในเดือนกุมภาพันธ์ พร้อมความวุ่นวายทั้งการไต่เขา 'Getting over it' ที่ปากบอกเล่นชิลๆ และการจับคู่ลุย 'It Takes Two' ในซีรีส์ #ChouxBitsTime",
    polaroid: [
      {
        from: { x: 128, y: 140, rotateZ: -90 },
        to: { x: 75, y: 42, rotateZ: 6 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260110-sJGtTP-IT5c-vid-1865.jpg",
        aspect: "video",
        scale: 0.9,
      },
      {
        from: { x: 128, y: 140, rotateZ: -44 },
        to: { x: 49, y: 62, rotateZ: -18 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/events/Screenshot 2026-12-16 012627.png",
        aspect: "square",
        scale: 1.3,
      },
      {
        from: { x: 128, y: 140, rotateZ: -44 },
        to: { x: 27, y: 33, rotateZ: 25 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/events/Screenshot 2026-12-16 012115.png",
        aspect: "square",
        scale: 0.8,
      },
      {
        from: { x: 128, y: 150, rotateZ: -63 },
        to: { x: 63, y: 76, rotateZ: 7 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260226-QNG6gE7MnpY-live-385.jpg",
        aspect: "video",
        scale: 0.6,
      },
      {
        from: { x: 128, y: 160, rotateZ: -63 },
        to: { x: 39, y: 28, rotateZ: -3 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260308-FyGX3YY2zZw-live-181.jpg",
        aspect: "square",
        scale: 0.4,
      },
    ],
  },
  {
    title: "ฉลองวันเกิด ชุดเมด & ตะลุยญี่ปุ่น",
    description:
      "เปลี่ยนบรรยากาศมาเป็นความสดใสและความน่ารักแบบจัดเต็ม ทั้งคัฟเวอร์เพลง 'องค์หญิงปิ๊ใหญ่' ไลฟ์ปาร์ตี้วันเกิดทำแพนเค้กจิ๋ว 5 ชั่วโมงเต็มในเดือนเมษายน ต่อด้วยอีเวนต์ชุดเมดที่ทุกคนรอคอย ปิดท้ายช่วงกลางปีด้วยการเดินเที่ยวงาน Thailand Fest ที่ญี่ปุ่นและทำเมี่ยงหมูสามชั้นทอดกินเอง",
    polaroid: [
      {
        from: { x: 128, y: 48, rotateZ: -90 },
        to: { x: 82, y: 72, rotateZ: -3 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260414-aJpBj_cTgoI-vid-237.jpg",
        aspect: "square",
        scale: 0.9,
      },
      {
        from: { x: 128, y: -16, rotateZ: -44 },
        to: { x: 56, y: 40, rotateZ: -6 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/events/Screenshot 2026-12-16 013037.png",
        aspect: "video",
        scale: 2,
      },
      {
        from: { x: 128, y: 49, rotateZ: -44 },
        to: { x: 32, y: 66, rotateZ: 5 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/events/Screenshot 2026-12-16 012846.png",
        aspect: "square",
        scale: 1.2,
      },
      {
        from: { x: 128, y: -16, rotateZ: -44 },
        to: { x: 66, y: 20, rotateZ: 6 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260608-Xi6eogW2hC4-live-258.jpg",
        aspect: "video",
        scale: 0.7,
      },
      {
        from: { x: 128, y: 49, rotateZ: -44 },
        to: { x: 17, y: 79, rotateZ: -5 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260430-2qFYsZNLYLw-live-196.jpg",
        aspect: "square",
        scale: 0.5,
      },
    ],
  },
  {
    title: "เกมจังหวะเดือด & ครัวคุณชูฟีเวอร์",
    description:
      "เข้าสู่ช่วงครึ่งปีหลังที่คึกคักทั้งเกมจังหวะและเมนูทำกินเอง—ตั้งแต่เปิดกล้องตีกลอง 'Taiko no Tatsujin' และเปิดห้องเล่น 'OSU! lazer Mania' กับมีมี่ ไปจนถึงไลฟ์ทำอาหารยอดฮิตอย่างบูตะด้ง สุกี้แห้ง ตำปลาร้ากุ้งสดครั้งแรกที่ญี่ปุ่น และไก่ทอดผักชุบแป้งทอดที่ยอดวิวพุ่งทะลุ 1.5K",
    polaroid: [
      {
        from: { x: 128, y: 48, rotateZ: 90 },
        to: { x: 82, y: 72, rotateZ: -3 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260911-6Si7e7qmgmA-live-1598.jpg",
        aspect: "square",
        scale: 0.9,
      },
      {
        from: { x: 128, y: 48, rotateZ: 90 },
        to: { x: 75, y: 43, rotateZ: 7 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260809-2tnUq5jEnAs-live-269.jpg",
        aspect: "square",
        scale: 1,
      },
      {
        from: { x: 128, y: 96, rotateZ: -44 },
        to: { x: 47, y: 40, rotateZ: -3 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260909-qkSx1sJfkIo-live-995.jpg",
        aspect: "square",
        scale: 1.3,
      },
      {
        from: { x: 128, y: 73, rotateZ: -44 },
        to: { x: 56, y: 76, rotateZ: 6 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260913-4F4-eB5_EAQ-live-1280.jpg",
        aspect: "video",
        scale: 1.4,
      },
      {
        from: { x: 128, y: 56, rotateZ: -44 },
        to: { x: 27, y: 57, rotateZ: 23 },
        image:
          "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/events/Screenshot 2026-12-16 013818.png",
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
        animateTextParallax(section, ".section2-title", ".section2-desc", {
          titleY: 164,
          descY: 128,
        });

        const polaroids =
          section.querySelectorAll<HTMLElement>(".section2-polaroid");

        polaroids.forEach((el) => {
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
        ใน 3 ไตรมาสของปีนี้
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
