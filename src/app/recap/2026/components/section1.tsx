"use client";
import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import MorphSlider from "@/components/MorphSlider";

const THUMB_BASE =
  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg";

const items = [
  {
    image: `${THUMB_BASE}/20261213-WmQhqWGokN8-live-541.jpg`,
    caption: "One",
    title: "ภารกิจจัดห้องที่ไม่มีวันจบ",
    description:
      "ปีที่ตั้งใจจะจัดห้องรูหนูขนาด 110 เซนติเมตรให้เป็นระเบียบสักที แต่สุดท้ายก็มัวแต่ขุดสมบัติที่ทำหายไปทั้งโฟมล้างหน้า ผ้ากันเปื้อนเนียโกะเซนเซ ยันถุงเท้าข้างเดียว จบไลฟ์ตอนเที่ยงคืนด้วยการเคลียร์ทางเดินไประเบียงได้นิดนึง—แล้วก็กลับมารกใหม่เหมือนเดิม",
  },
  {
    image: `${THUMB_BASE}/20261129-beLzwg3a1ig-live-249.jpg`,
    caption: "Two",
    title: "พัสดุทางเรือ 24 กิโลจากไทย",
    description:
      "ศึกหนักประจำปีเริ่มตั้งแต่แกะกล่องเสบียงทางเรือหนัก 24 กิโลกรัมที่ขนของจากไทยมาญี่ปุ่น ต่อด้วยไลฟ์นั่งชอปออนไลน์ทั้งที่ยังมึนคาเฟอีนจากคาราเมลมัคคิอาโต้ เพื่อตามหาราวแขวนผ้าตัว L กับกล่องใต้เตียงมาช่วยชีวิตพื้นที่ในห้อง",
  },
  {
    image: `${THUMB_BASE}/20261023-11oYcruK18I-live-539.jpg`,
    caption: "Three",
    title: "ครัวคุณชู & ชูชวนชิม",
    description:
      "อยู่ญี่ปุ่นก็ห้ามขาดความแซ่บ ปีนี้ครัวคุณชูเสิร์ฟครบทั้งก๋วยเตี๋ยวน้ำตกเนื้อ หมาล่าเส้นมันหนึบซุปนมถั่วเหลือง ปูอบวุ้นเส้น ยันตำปลาร้ากุ้งสดครั้งแรกที่ญี่ปุ่น แถมยังมีทริปกลับไทยไปจัดเคเอฟซีและเติมเสบียงของอร่อยให้หายคิดถึงด้วย",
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
        เปิดต้นปีด้วย
      </h3>
      <div className="flex p-6 items-center justify-center gap-6 w-dvw h-dvh">
        <div className="w-full h-full min-w-0 flex-3 bg-muted rounded-xl">
          <MorphSlider
            loop
            aberration={1}
            autoplay={true}
            autoplayDelay={6}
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
