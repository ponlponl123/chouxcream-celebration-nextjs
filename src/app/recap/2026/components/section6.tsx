"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import DriftWall from "@/components/DriftWall";

gsap.registerPlugin(ScrollTrigger);

const THUMB_BASE =
  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg";

const items = [
  {
    image: `${THUMB_BASE}/20260110-sJGtTP-IT5c-vid-1865.jpg`,
    title: "เจ้าหญิงทรราช - Daughter Of Evil Thai ver.",
  },
  {
    image: `${THUMB_BASE}/20260911-6Si7e7qmgmA-live-1598.jpg`,
    title: "ไก่ทอด กับ ผักชุบแป้งทอดด",
  },
  {
    image: `${THUMB_BASE}/20261008-thM8EQ1vJ3o-live-1571.jpg`,
    title: "ชูชวนชิม กลับไทยมากิน KFC ไทยแลนด์",
  },
  {
    image: `${THUMB_BASE}/20261009-BCy8eNiu314-live-1490.jpg`,
    title: "เปิดตลาด!!! ญี่ปุ่นมาแน้ววววววจ่ะ",
  },
  {
    image: `${THUMB_BASE}/20260913-4F4-eB5_EAQ-live-1280.jpg`,
    title: "OSU! lazer Mania : เปิดห้องเล่นกับมีมี่",
  },
  {
    image: `${THUMB_BASE}/20261005-izOQCBmbf7U-live-1238.jpg`,
    title: "มานั่งพับกระดาษงับ",
  },
  {
    image: `${THUMB_BASE}/20260907-WqICVIGJZQQ-live-1106.jpg`,
    title: "จิ้งโจร เปิดกล้องหิว",
  },
  {
    image: `${THUMB_BASE}/20260909-qkSx1sJfkIo-live-995.jpg`,
    title: "ทำบูตะด้ง!!กันนนนน",
  },
  {
    image: `${THUMB_BASE}/20261207-ttaLqvDndLo-live-804.jpg`,
    title: "ทำเตี๋ยวน้ำตกเนื้อ สไตล์คนอยู่ญี่ปุ่น",
  },
  {
    image: `${THUMB_BASE}/20261011-dRP-gwEWWhs-live-774.jpg`,
    title: "ประมูลตุ๊กตามีมี่",
  },
  {
    image: `${THUMB_BASE}/20260915-5F4lof72G8Q-live-667.jpg`,
    title: "จิ้งโจร เปิดกล้องหิว สุกี้แห้ง",
  },
  {
    image: `${THUMB_BASE}/20261003-TgrdK9QQOGA-live-661.jpg`,
    title: "เมนูที่อยากกินที่ไทย",
  },
  {
    image: `${THUMB_BASE}/20261020-qLwHlOet0NE-live-562.jpg`,
    title: "ปูอบวุ้นเส้น!",
  },
  {
    image: `${THUMB_BASE}/20260918-ppZMnD3_JrA-live-557.jpg`,
    title: "เขียนชื่อตามรีเควส เป็นภาษาญี่ปุ่น!",
  },
  {
    image: `${THUMB_BASE}/20261213-WmQhqWGokN8-live-541.jpg`,
    title: "FreeTalk คุยไปจัดห้องไป",
  },
  {
    image: `${THUMB_BASE}/20261023-11oYcruK18I-live-539.jpg`,
    title: "หมาล่าเส้นมันหนึบ+ซุปนมถั่วเหลือง",
  },
  {
    image: `${THUMB_BASE}/20260427-AyzDpn7Wa98-live-404.jpg`,
    title: "OSU Mania : เปิดห้องเล่นกับมีมี่",
  },
  {
    image: `${THUMB_BASE}/20261008-P1vJvZL9we4-live-400.jpg`,
    title: "ชูชวนชิม กลับไทยมากิน KFC ไทยแลนด์",
  },
  {
    image: `${THUMB_BASE}/20261208-uYwgkbNAdUc-live-390.jpg`,
    title: "เติมเสบียง! EP2 กลับไทยไปหม่ำอะไรมาบ้างเอ่ยยย",
  },
  {
    image: `${THUMB_BASE}/20260226-QNG6gE7MnpY-live-385.jpg`,
    title: "Getting over it : เล่นชิลๆน่า",
  },
  {
    image: `${THUMB_BASE}/20260902-7QbVMKBQqiQ-live-373.jpg`,
    title: "บิดชิมครีม 07 : คาเฟ่หมูจิ๋ว / สวนน้ำ",
  },
  {
    image: `${THUMB_BASE}/20260819-NwfYA6qrfvw-live-373.jpg`,
    title: "จิ้งโจร เปิดกล้องหิว",
  },
  {
    image: `${THUMB_BASE}/20261025-bElTttoipjY-live-369.jpg`,
    title: "OSU! lazer Mania (เล่นถึงตี1งับ)",
  },
  {
    image: `${THUMB_BASE}/20261002-KTY4k3dd2yc-live-362.jpg`,
    title: "เมนูที่อยากกินที่ไทย",
  },
  {
    image: `${THUMB_BASE}/20261008-7xXd_FNV9Jc-live-359.jpg`,
    title: "ชูชวนชิม กลับไทยมากิน KFC ไทยแลนด์",
  },
  {
    image: `${THUMB_BASE}/20260602-CBxZHE6dCHE-live-348.jpg`,
    title: "เมี่ยงหมูสามชั้นทอด!",
  },
  {
    image: `${THUMB_BASE}/20260828--V-Q5u2xxTY-live-329.jpg`,
    title: "พิซซ่าอ้วนๆกับต้นขาอวบๆ",
  },
  {
    image: `${THUMB_BASE}/20260721-TLYxko5u528-live-328.jpg`,
    title: "เปิดกล้อง ทำแกงกะหรี่ญี่ปุ่น!",
  },
  {
    image: `${THUMB_BASE}/20260607-d044N5eGnew-live-324.jpg`,
    title: "กองโจร ไลฟ์อะไรดีนะะะะ",
  },
  { image: `${THUMB_BASE}/20260901-Jm8q3CCWr4A-live-320.jpg`, title: "หม่ำๆ" },
  {
    image: `${THUMB_BASE}/20260627-il7Ae-nULRc-live-318.jpg`,
    title: "OSU Mania : เปิดห้องเล่นกับมีมี่",
  },
  {
    image: `${THUMB_BASE}/20260725-l7DQVYJC7Y0-live-316.jpg`,
    title: "Hololive Dreams : พาส่องเกมฟรี!",
  },
  {
    image: `${THUMB_BASE}/20260901-6CRpdstwJZo-live-315.jpg`,
    title: "หม่ำๆ แบบแอบผู้คุม",
  },
  {
    image: `${THUMB_BASE}/20261029-hqrZu_yg2Ls-live-299.jpg`,
    title: "วาดก้อนผีโง่ โดย จูกีมนักปราบผี",
  },
  {
    image: `${THUMB_BASE}/20260804-Wm8qJWQVDW4-live-295.jpg`,
    title: "Hololive Dreams",
  },
  {
    image: `${THUMB_BASE}/20260707-ZflrQjvKEvA-live-284.jpg`,
    title: "Tanabata Event : แปะคำอวยพร ตกแต่งต้นไผ่",
  },
  {
    image: `${THUMB_BASE}/20260528-_WuHxKes44A-live-280.jpg`,
    title: "สาวเมด พร้อมลุยยย!!",
  },
  {
    image: `${THUMB_BASE}/20260704-RyI9lLh3oNA-live-279.jpg`,
    title: "ลองข้อสอบ O-NET ป.6",
  },
  {
    image: `${THUMB_BASE}/20261003-NRRO2ckjBJA-live-278.jpg`,
    title: "เมนูที่อยากกินที่ไทย",
  },
  {
    image: `${THUMB_BASE}/20260228-jixVEz4gKjo-live-278.jpg`,
    title: "ชูครีมน่ะไม่ได้เขียงซะหน่อยนะ!!",
  },
  {
    image: `${THUMB_BASE}/20260808-St0eOIV8-8s-live-276.jpg`,
    title: "OSU Mania (เล่น2-4ทุ่ม)",
  },
  {
    image: `${THUMB_BASE}/20260822-l49RiJQ8qns-live-269.jpg`,
    title: "OSU! lazer Mania (เล่น4ทุ่ม-เที่ยงคืน)",
  },
  {
    image: `${THUMB_BASE}/20260809-2tnUq5jEnAs-live-269.jpg`,
    title: "ทำตำปลาร้ากุ้งสดเองครั้งแรกที่ญี่ปุ่น!!",
  },
  {
    image: `${THUMB_BASE}/20261206-Cz7rdooPWoE-live-268.jpg`,
    title: "In a Bit of Tales : 7 เรื่องราวสยองขวัญ",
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
      className="w-dvw h-dvh mt-[3dvh] flex p-16 items-center justify-center gap-6 relative"
    >
      <div className="absolute inset-0 mask-t-from-0 mask-b-from-0 pointer-events-none">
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
          คลิปและสตรีมที่มีมี่แวะเวียนกลับมาดูซ้ำมากที่สุดในปีนี้
        </span>
      </div>
    </section>
  );
}
