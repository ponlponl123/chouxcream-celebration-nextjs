"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);
import { TConductorInstance } from "react-canvas-confetti/dist/types/index";
import Fireworks from "react-canvas-confetti/dist/presets/fireworks";
import { GitMergeIcon, HeartIcon } from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion } from "framer-motion";
import { twMerge } from "tailwind-merge";
import { Button } from "@heroui/button";

import "@/styles/recap-2026.css";
import Link from "next/link";
import { ConfettiIcon } from "@phosphor-icons/react/dist/ssr/Confetti";

import Mail from "./components/mail";
import HeroLanding from "./components/hero-landing";
import { MouseScrollIcon } from "@phosphor-icons/react/dist/ssr/MouseScroll";
import { Section1 } from "./components/section1";
import { Section2 } from "./components/section2";
import { Section3 } from "./components/section3";

function Page() {
  const controller = useRef<TConductorInstance | null>(null);
  const [isContentReady, setIsContentReady] = React.useState(false);
  const [isMailHovered, setIsMailHovered] = React.useState(false);
  const [hearts, setHearts] = React.useState<
    { id: number; x: number; color: string }[]
  >([]);
  const [selectedMemory, setSelectedMemory] = React.useState<{
    name: string;
    img: string;
  } | null>(null);

  const colors = React.useMemo(
    () => [
      "text-red-500",
      "text-pink-500",
      "text-purple-500",
      "text-yellow-500",
    ],
    [],
  );

  const handleSendLove = React.useCallback(() => {
    const id = Date.now();
    const x = Math.random() * 100 - 50;
    const color = colors[Math.floor(Math.random() * colors.length)];

    setHearts((prev) => [...prev, { id, x, color }]);

    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 2000);
  }, [colors]);

  const onInitHandler = React.useCallback(
    ({ conductor }: { conductor: TConductorInstance }) => {
      controller.current = conductor;
      if (!controller.current) return;

      controller.current.run({ speed: 3, duration: 3000, delay: 2600 });
    },
    [],
  );

  useGSAP(
    () => {
      if (!isContentReady) return;
      let targetY = window.scrollY;
      let isSnapping = false;
      const onWheel = (e: WheelEvent) => {
        e.preventDefault();
        if (isSnapping) return;

        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const nextY = Math.max(0, Math.min(maxScroll, targetY + e.deltaY));

        const snapSections = Array.from(
          document.querySelectorAll<HTMLElement>("#section-2 section"),
        );
        if (snapSections.length > 0) {
          const scrollingDown = e.deltaY > 0;
          const snapTops = snapSections.map((el) =>
            Math.max(
              0,
              Math.min(maxScroll, window.scrollY + el.getBoundingClientRect().top),
            ),
          );

          const targetSnap = scrollingDown
            ? snapTops.find(
                (top) =>
                  top > window.scrollY + 10 &&
                  (nextY >= top - window.innerHeight * 0.45 ||
                    snapTops.some((t) => Math.abs(t - window.scrollY) < 20)),
              )
            : [...snapTops]
                .reverse()
                .find(
                  (top) =>
                    top < window.scrollY - 10 &&
                    (nextY <= top + window.innerHeight * 0.45 ||
                      snapTops.some((t) => Math.abs(t - window.scrollY) < 20)),
                );

          if (targetSnap !== undefined) {
            targetY = targetSnap;
            isSnapping = true;
            gsap.to(window, {
              scrollTo: { y: targetY, autoKill: false },
              duration: 0.75,
              ease: "power3.out",
              overwrite: "auto",
              onComplete: () => {
                isSnapping = false;
              },
            });
            return;
          }
        }

        targetY = nextY;
        gsap.to(window, {
          scrollTo: { y: targetY, autoKill: false },
          duration: 0.8,
          ease: "power3.out",
          overwrite: "auto",
        });
      };
      window.addEventListener("wheel", onWheel, { passive: false });
      gsap.to(".hero-bg-parallax", {
        yPercent: 32,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-bg-parallax",
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
      return () => window.removeEventListener("wheel", onWheel);
    },
    { dependencies: [isContentReady] },
  );

  return (
    <div className={twMerge("contents", isMailHovered && "mailcard-hovered")}>
        <AnimatePresence key="recap-2026" mode="wait">
          <HeroLanding
            key="hero-intro"
            onContentReady={() => setIsContentReady(true)}
          />
          {isContentReady && (
            <motion.main
              key="main"
              animate={{ opacity: 1 }}
              className="flex flex-col gap-6 items-center justify-center min-h-screen h-full w-full z-50 apply-default-transition relative"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              transition={{ duration: 0.64 }}
            >
              <Fireworks key="fireworks" onInit={onInitHandler} />
              <motion.h1
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-semibold text-hbd-title"
                initial={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.64 }}
              >
                🎂 Happy birthday 🎉
              </motion.h1>
              <motion.h2
                animate={{ opacity: 1, y: 0 }}
                className="text-8xl text-center text-chouxcream-title"
                initial={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.64, delay: 0.16 }}
              >
                シュークリーム
              </motion.h2>
              <motion.span
                animate={{ opacity: 1, y: 0 }}
                className="text-chouxcream-aniversary"
                initial={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.64, delay: 0.32 }}
              >
                {new Date().getFullYear() - 2023} Year&apos;s Anniversary
              </motion.span>
              <motion.span
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-6 flex items-center gap-1 text-sm text-muted-foreground animate-bounce"
                initial={{ opacity: 0, y: 6 }}
                transition={{ duration: 1, delay: 3.6 }}
            >
              <MouseScrollIcon size={20} weight="fill" />
              เลื่อนลงเพื่อดูสถิติและความทรงจำดีๆ ในปีนี้!
              </motion.span>
            </motion.main>
          )}
          {isContentReady && (
          <div key="content">
            <div id="section-1" aria-label="First Impression">
              <Section1 />
            </div>
              <div id="section-2" aria-label="Special Moments">
                <Section2 />
              </div>
              <div id="section-3" aria-label="Quote &amp; Meme Board">
                <Section3 />
              </div>
              <section
                key="section-stats"
                className="w-full py-12 z-10 apply-default-transition"
              >
                <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                  {[
                    {
                      label: "Subscribers",
                      value: {
                        before: 3.23,
                        after: 3.57,
                      },
                      unit: "k",
                    },
                    {
                      label: "Videos",
                      value: {
                        before: 551,
                        after: 564,
                      },
                      unit: "",
                    },
                    {
                      label: "Streams",
                      value: {
                        before: 608,
                        after: 672,
                      },
                      unit: "h",
                    },
                    { label: "Smiles", value: "∞" },
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      className="flex flex-col items-center"
                      initial={{ opacity: 0, y: 20 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileInView={{ opacity: 1, y: 0 }}
                    >
                      <div className="text-4xl font-bold text-white mb-2 relative">
                        {typeof stat.value === "string" ? (
                          stat.value
                        ) : (
                          <>
                            {stat.value.after}
                            {stat.unit}+
                            <span
                              className={twMerge(
                                "text-xs font-medium px-1 py-0.5 rounded-sm block absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6",
                                (stat.value.after -
                                  stat.value.before / stat.value.before) *
                                  100 >=
                                  5
                                  ? " text-green-400 bg-green-500/20"
                                  : " text-gray-400 bg-gray-500/20",
                              )}
                            >
                              {(stat.value.after -
                                stat.value.before / stat.value.before) *
                                100 >=
                              5
                                ? ` +${(
                                    (stat.value.after - stat.value.before) /
                                    stat.value.before
                                  ).toFixed(2)}%`
                                : ""}
                            </span>
                          </>
                        )}
                      </div>
                      <span className="text-gray-400">{stat.label}</span>
                    </motion.div>
                  ))}
                </div>
              </section>
              <section
                key="section-thankyou-card"
                className="h-max flex flex-col items-center w-full z-10 py-12 relative mailcard-section"
              >
                <Mail onMailHovered={(v) => setIsMailHovered(v)} />
                <Button
                  isIconOnly
                  className="mt-4"
                  color="warning"
                  radius="full"
                  size="sm"
                  variant="flat"
                  onPress={handleSendLove}
                >
                  💛
                </Button>
              </section>
              <section
                key="section-forcontributions"
                className="h-max justify-items-center w-max mx-auto z-10 py-12 mt-56 mb-16 apply-default-transition grid grid-cols-1 md:grid-cols-2 relative"
              >
                <div className="w-full max-w-xs p-6 flex flex-col items-start justify-start gap-4 bg-foreground/10 rounded-2xl max-md:rounded-b-none md:rounded-r-none">
                  <GitMergeIcon size={32} weight="fill" />
                  <motion.h2
                    className="text-sm font-medium"
                    initial={{ opacity: 0, y: 20 }}
                    viewport={{ once: true }}
                    whileInView={{ opacity: 1, y: 0 }}
                  >
                    มีส่วนร่วมในการสร้าง ChouxCream Celebration ในปีหน้า! 🎉
                  </motion.h2>
                  <p className="-mt-2 text-xs text-foreground/60">
                    เรากำลังพัฒนา ChouxCream Recap ปี 2027 อยู่เลย, หากมีไอเดียเจ๋งๆ
                    อย่าลังเลที่จะแชร์กับเรา!
                  </p>
                  <Button
                    as={Link}
                    color="warning"
                    href="https://github.com/ponlponl123/chouxcream-celebration-nextjs"
                    radius="full"
                    rel="noreferrer"
                    size="sm"
                    target="_blank"
                  >
                    Fork เลย!
                  </Button>
                </div>
                <div className="w-full max-w-xs p-6 flex flex-col items-start justify-start gap-4 bg-foreground/5 rounded-2xl max-md:rounded-t-none md:rounded-l-none">
                  <ConfettiIcon size={32} weight="fill" />
                  <motion.h2
                    className="text-sm font-medium"
                    initial={{ opacity: 0, y: 20 }}
                    viewport={{ once: true }}
                    whileInView={{ opacity: 1, y: 0 }}
                  >
                    ย้อนกลับไปดู ChouxCream Celebration 2025
                  </motion.h2>
                  <p className="-mt-2 text-xs text-foreground/60">
                    เราได้สร้าง Recap ของปี 2025 ไว้แล้ว,
                    หากคุณอยากย้อนกลับไปดูความทรงจำดีๆ สามารถเข้าไปดูได้เลย!
                  </p>
                  <Button
                    as={Link}
                    color="warning"
                    href={"http://localhost:3002/recap/2025"}
                    radius="full"
                    size="sm"
                    variant="flat"
                  >
                    ไปเลย!
                  </Button>
                </div>
              </section>
            </div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {hearts.map((heart) => (
            <motion.div
              key={heart.id}
              animate={{ opacity: 1, y: -120, scale: 1 }}
              className={`fixed bottom-24 left-1/2 -translate-x-1/2 text-4xl ${heart.color} z-30 pointer-events-none`}
              exit={{ opacity: 0, y: -160, scale: 0.6 }}
              initial={{ opacity: 0, y: 40, scale: 0.5 }}
              style={{ x: heart.x }}
              transition={{ duration: 2, ease: "easeOut" }}
            >
              <HeartIcon weight="fill" />
            </motion.div>
          ))}
        </AnimatePresence>
        <AnimatePresence>
          {selectedMemory && (
            <motion.div
              key="memory-modal"
              animate={{ opacity: 1 }}
              className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur"
              exit={{ opacity: 0 }}
              initial={{ opacity: 0 }}
              onClick={() => setSelectedMemory(null)}
            >
              <motion.div
                animate={{ scale: 1, opacity: 1, y: 0 }}
                className="relative bg-black/80 border border-white/10 rounded-lg max-w-lg w-[90%] p-4"
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  alt={selectedMemory.name}
                  className="w-full rounded-md mb-4"
                  src={selectedMemory.img}
                />
                <p className="text-white font-semibold mb-4 text-center">
                  {selectedMemory.name}
                </p>
                <Button
                  className="mx-auto block"
                  color="warning"
                  size="sm"
                  onPress={() => setSelectedMemory(null)}
                >
                  Close
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
    </div>
  );
}

export default Page;
