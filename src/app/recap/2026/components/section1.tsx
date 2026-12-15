"use client";
import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import MorphSlider from "@/components/MorphSlider";
import { EVENT_BASE, THUMB_BASE } from "@/config/media";

const items = [
  {
    image: `${THUMB_BASE}/20260108-pRsHOeouUPA-live-206.jpg`,
    caption: "",
    title: "เล่าเรื่องกินกันทั้งอาทิตย์ช่วงปีใหม่",
    description:
      "เปิดต้นปี 2026 ด้วยไลฟ์แรกของซีรีส์ ChouxBitsTime ที่ชูครีมมานั่งเมาท์มอยเรื่องของกินตลอดทั้งสัปดาห์ช่วงปีใหม่ที่ญี่ปุ่น คุยกันเพลินๆ ยาวนานกว่า 3 ชั่วโมงครึ่ง เหมือนได้มานั่งอัปเดตชีวิตและแบ่งปันมื้ออร่อยต้อนรับปีใหม่ไปพร้อมๆ กับมีมี่ตั้งแต่สัปดาห์แรกของปี",
  },
  {
    image: `${EVENT_BASE}/Screenshot%202026-12-15%20041032.png`,
    caption: "",
    title: "RolePlay เจ้าหญิงสาย S “คุกเข่าลงซะสิ พวกหมูโสโครก”",
    description:
      "ต่อยอดความปังจากเพลงคัฟเวอร์ *เจ้าหญิงทรราช (Daughter Of Evil Thai ver.)* ที่ปล่อยเมื่อต้นเดือน ด้วยไลฟ์สวมบทบาทเป็นเจ้าหญิงสาย S ยาวกว่า 4 ชั่วโมงเต็ม จัดเต็มทั้งอินเนอร์และบทพูดสุดแสบที่ทำเอาแชทต้องยอมคุกเข่าตามคำสั่งกันทั้งไลฟ์",
  },
  {
    image: `${THUMB_BASE}/20260117-n33bYD3DHyQ-live-163.jpg`,
    caption: "",
    title: "ลิสต์เมนูที่อยากกิน ถ้าได้กลับไทย",
    description:
      "เปิดลิสต์ความหิวตั้งแต่กลางเดือนมกราคม กับไลฟ์ที่ชูครีมมานั่งลิสต์สารพัดเมนูอาหารไทยที่อยากกินถ้าได้กลับไทย คุยเรื่องของอร่อยกันเพลินๆ ยาวเกือบ 4 ชั่วโมง—ก่อนที่ความฝันเรื่องของกินเหล่านี้จะกลายเป็นจริงในช่วงปลายปี",
  },
  {
    image: `${THUMB_BASE}/20260129-XcRc9z7X92Y-live-236.jpg`,
    caption: "",
    title: "FreeTalk คุยไปจัดห้องไป (มาราธอน 5 ชั่วโมงครึ่ง!)",
    description:
      "ปิดท้ายเดือนแรกของปีด้วยภารกิจจัดห้องที่ยาวนานเกือบ 5 ชั่วโมงครึ่ง นั่งคุยเล่นกับมีมี่ไปเรื่อยๆ ระหว่างพยายามเคลียร์พื้นที่ห้อง—เป็นจุดเริ่มต้นของตำนานการเก็บห้องตลอดปี 2026 ที่ทั้งอบอุ่น วุ่นวาย และเป็นกันเองสุดๆ",
  },
];

export function Section1() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [212, -212]);
  const descY = useTransform(scrollYProgress, [0, 1], [256, -256]);

  const current = items[activeIndex];

  return (
    <section ref={sectionRef} className="w-dvw h-dvh mb-[16vh]">
      <h3 className="mx-auto text-center mt-[50vh] mb-[14vh] text-7xl">
        บทแรกของปี 2026
      </h3>
      <div className="flex p-6 items-center justify-center gap-6 w-dvw h-dvh">
        <div className="w-full h-full min-w-0 flex-3 bg-muted rounded-xl">
          <MorphSlider
            loop
            aberration={1}
            autoplay={true}
            autoplayDelay={8}
            drift={0.7}
            duration={1.1}
            ease="power2.inOut"
            intensity={1.2}
            items={items}
            overlayColor="#05060a"
            radius={16}
            scale={2.4}
            showCaptions={false}
            showControls={true}
            showIndicators={false}
            transition="melt"
            onSlideChange={setActiveIndex}
          />
        </div>
        <div className="min-w-0 flex-2 flex flex-col gap-6">
          <motion.div style={{ y: titleY }}>
            <AnimatePresence mode="wait">
              <motion.h1
                key={`title-${activeIndex}`}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                className="text-6xl"
                exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
                initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              >
                {current.title}
              </motion.h1>
            </AnimatePresence>
          </motion.div>
          <motion.div style={{ y: descY }}>
            <AnimatePresence mode="wait">
              <motion.span
                key={`desc-${activeIndex}`}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                className="text-lg block"
                exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
                initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                transition={{
                  duration: 0.65,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {current.description}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
