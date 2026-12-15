"use client";
import React from "react";
import Countdown from "react-countdown";
import { AnimatePresence, motion } from "framer-motion";
import { DiscordLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { gsap } from "gsap";
import { SparkleIcon } from "@phosphor-icons/react/dist/ssr/Sparkle";
import dynamic from "next/dynamic";

const RecapPage = dynamic(() => import("./recap/2026/page"), { ssr: false });

import CountdownRenderer from "@/app/countdown";
import { getBangkokYear } from "@/config/date";
import { siteConfig } from "@/config/site";
import { getCountdownTargetMs } from "@/lib/utils";
import GhostFibers from "@/components/GhostFibers";

function Page() {
  const [mounted, setMounted] = React.useState(false);
  const [targetTime, setTargetTime] = React.useState<number | null>(null);
  const [syncVersion, setSyncVersion] = React.useState(0);
  const clockOffsetRef = React.useRef<number>(0);
  const [timeleft, setTimeleft] = React.useState<number>(Infinity);
  const [isCompleted, setIsCompleted] = React.useState<boolean>(false);
  const [showRecap, setShowRecap] = React.useState<boolean>(false);

  React.useEffect(() => {
    let active = true;
    const t0 = Date.now();

    const applyTarget = (nextTarget: number, offset: number) => {
      if (!active) return;
      clockOffsetRef.current = offset;
      const remaining = nextTarget - (Date.now() + offset);

      setTargetTime(nextTarget);
      setTimeleft(remaining);
      setIsCompleted(remaining <= 0);
      setShowRecap(remaining <= 0);
      setSyncVersion((v) => v + 1);
      setMounted(true);
    };

    const params = new URLSearchParams({ t: String(t0) });
    const debugKey = new URLSearchParams(window.location.search).get(
      "DEBUG_UNLOCK_RECAP_COUNTDOWN_KEY",
    );

    if (debugKey) {
      params.set("DEBUG_UNLOCK_RECAP_COUNTDOWN_KEY", debugKey);
    }

    fetch(`/api/countdown?${params.toString()}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { targetTime?: number; serverNow?: number }) => {
        if (!data?.targetTime || !data?.serverNow) throw new Error("invalid");
        const t1 = Date.now();
        const estimatedServerNow = data.serverNow + (t1 - t0) / 2;

        applyTarget(data.targetTime, estimatedServerNow - t1);
      })
      .catch(() => {
        applyTarget(getCountdownTargetMs(Date.now()), 0);
      });

    return () => {
      active = false;
    };
  }, []);

  const onCountdownComplete = () => {
    setTimeout(() => {
      setIsCompleted(true);
      setTimeleft(0);
      let tl = gsap.timeline();

      tl.to(".countdown-text:not(.countdown-by)", {
        opacity: 0,
        delay: 2,
      })
        .to(".countdown-by", {
          opacity: 1,
          delay: 0.5,
        })
        .to(".countdown-by", {
          opacity: 0,
          delay: 2,
        })
        .then(() => {
          setTimeout(() => {
            setShowRecap(true);
          }, 1000);
        });
    }, 1000);
  };

  if (!showRecap) {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10 flex-1 min-w-0 h-full">
          <motion.div
            animate={{ opacity: timeleft > 10 * 1000 ? 1 : 0 }}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
          >
            <GhostFibers
              intro
              mouseInteraction
              pulseOnClick
              brightness={1}
              density={1}
              depthOfField={0.85}
              fiberStyle="dots"
              flow={0.1}
              focusDepth={0}
              foldGlow={1}
              glow={0.8}
              glowColor="#ffeab3"
              gradient="depth"
              grain={0.06}
              hoverEffect="focus"
              layers={3}
              lightMode={false}
              lineColor="#eab308"
              mouseStrength={1}
              particles={0.5}
              perspective={0.65}
              rollSpeed={0.15}
              rotation={18}
              scale={1}
              secondaryColor="#ffecb4"
              sparkle={0.5}
              speed={0.15}
              spread={1}
              thickness={1}
              threads={72}
              tips={0}
              twist={1.2}
              vignette={0.3}
              volume={0.7}
              waves={1}
            />
          </motion.div>
          <div className="flex flex-col w-full max-w-2xl text-center items-center justify-center gap-1">
            <AnimatePresence key="countdown-timer-container" initial={true}>
              {timeleft > 60 * 1000 && (
                <>
                  <motion.div
                    key="hero-countdown-container"
                    className="relative flex flex-col items-center justify-center gap-6 min-h-screen"
                    exit={{
                      opacity: 0,
                    }}
                    layoutId="hero-countdown-container"
                  >
                    <div className="-mt-24" />
                    <motion.h1
                      key="countdown-title"
                      animate={{ opacity: 1, y: 0 }}
                      className="text-9xl max-lg:text-8xl max-md:text-7xl max-sm:text-6xl countdown-title countdown-text bg-linear-150 from-amber-50 to-amber-500 bg-clip-text text-transparent font-bold"
                      data-apply-default-transitions="false"
                      initial={{ opacity: 0, y: -12 }}
                      layoutId="countdown-title"
                      transition={{ duration: 1 }}
                    >
                      シュークリーム
                    </motion.h1>
                    <motion.h2
                      key="countdown-description"
                      animate={{ opacity: 1, y: 0 }}
                      className="text-4xl max-lg:text-3xl max-md:text-2xl max-sm:text-xl countdown-description countdown-text mt-20"
                      data-apply-default-transitions="false"
                      initial={{ opacity: 0, y: -12 }}
                      layoutId="countdown-description"
                      transition={{
                        duration: 1,
                        delay: !isCompleted ? 0.1 : 0,
                      }}
                    >
                      มาร่วมฉลองวันเกิดสุดพิเศษด้วยกัน
                      <br />
                      ในวันที่ 22 ธันวาคม{" "}
                      {targetTime ? getBangkokYear(targetTime) : 2026}!
                    </motion.h2>
                    <motion.a
                      key="countdown-link"
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 countdown-text"
                      data-apply-default-transitions="false"
                      href={`${siteConfig.links.youtube}?ref=choux-countdown`}
                      initial={{ opacity: 0, y: -12 }}
                      layoutId="countdown-link"
                      rel="noopener noreferrer"
                      target="_blank"
                      transition={{
                        duration: 1,
                        delay: !isCompleted ? 0.2 : 0,
                      }}
                    >
                      <button className="px-6 py-3 text-xl bg-amber-400 text-white rounded-full hover:bg-amber-500 active:scale-95 apply-default-transition active:duration-75!">
                        ติดตาม ChouxCream シュークリーム
                      </button>
                    </motion.a>
                  </motion.div>
                  <motion.div
                    key="getready-countdown-container"
                    className="relative flex flex-col items-center justify-center gap-6 min-h-[48dvh] mb-42"
                    exit={{
                      opacity: 0,
                    }}
                    layoutId="getready-countdown-container"
                  >
                    <div className="-mt-24" />
                    <SparkleIcon
                      className="text-amber-100"
                      size={96}
                      weight="fill"
                    />
                    <h1
                      className="text-7xl max-lg:text-6xl max-md:text-5xl max-sm:text-4xl whitespace-nowrap countdown-title countdown-text bg-linear-150 from-amber-50 to-amber-500 bg-clip-text text-transparent font-bold"
                      data-apply-default-transitions="false"
                    >
                      เพื่อประสบการณ์ที่ดีที่สุด
                    </h1>
                    <h2
                      className="text-xl countdown-description countdown-text"
                      data-apply-default-transitions="false"
                    >
                      เราขอแนะนำให้รับชมด้วยอุปกรณ์คอมพิวเตอร์ที่มีขนาดหน้าจอที่ 1920x1080
                      และรับชมแบบเต็มหน้าจอ
                      <br />
                      <br />
                      รวมถึงการเปิด Hardware Acceleration
                      เพื่อให้สามารถประมวลผลกราฟิกได้อย่างเต็มที่
                      และลดอาการกระตุก/แลคขณะกำลังรับชมอย่างมีนัยสำคัญ
                    </h2>
                    <a
                      className="mt-3 countdown-text"
                      data-apply-default-transitions="false"
                      href={`${siteConfig.links.gpuGuide}?ref=choux-countdown`}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <button className="px-6 py-3 text-xl bg-amber-400 text-white rounded-full hover:bg-amber-500 active:scale-95 apply-default-transition active:duration-75!">
                        ดูวิธีเปิด Hardware Acceleration
                      </button>
                    </a>
                  </motion.div>
                </>
              )}
              {mounted && targetTime !== null && !isCompleted && (
                <motion.div
                  key="completionist"
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-48"
                  data-apply-default-transitions="false"
                  exit={{ opacity: 0, scale: 0.8 }}
                  initial={{ opacity: 1, scale: 1 }}
                  layoutId="countdown-completionist"
                  transition={{ duration: 1 }}
                >
                  <Countdown
                    key={`${targetTime}-${syncVersion}`}
                    date={targetTime}
                    now={() => Date.now() + clockOffsetRef.current}
                    renderer={CountdownRenderer}
                    onComplete={onCountdownComplete}
                    onTick={(d) => {
                      setTimeleft(d.total);
                      if (d.total === 60 * 1000) {
                        document.body.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                          inline: "nearest",
                        });
                      }
                    }}
                  />
                  <h3 className="mt-6">
                    {timeleft < 60 * 1000 ? "ไกล้จะถึงเวลาแล้ว!" : ""}
                  </h3>
                </motion.div>
              )}
              {timeleft > 60 * 1000 && (
                <motion.div
                  key="group-countdown"
                  className="relative flex flex-col items-center justify-center gap-6 min-h-screen"
                  exit={{
                    opacity: 0,
                  }}
                  layoutId="group-countdown"
                >
                  <DiscordLogoIcon size={100} weight="fill" />
                  <motion.h1
                    key="countdown-group-title"
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl max-lg:text-5xl max-md:text-4xl max-sm:text-3xl countdown-title countdown-text bg-linear-150 from-amber-50 to-amber-500 bg-clip-text text-transparent font-bold"
                    data-apply-default-transitions="false"
                    initial={{ opacity: 0, y: -12 }}
                    layoutId="countdown-group-title"
                    transition={{ duration: 1 }}
                  >
                    เข้าร่วมกลุ่มคอมมูนิตี้
                  </motion.h1>
                  <motion.h2
                    key="countdown-group-description"
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl max-lg:text-2xl max-md:text-xl max-sm:text-lg countdown-description countdown-text mt-8"
                    data-apply-default-transitions="false"
                    initial={{ opacity: 0, y: -12 }}
                    layoutId="countdown-group-description"
                    transition={{ duration: 1, delay: !isCompleted ? 0.1 : 0 }}
                  >
                    มาพูดคุยกับเพื่อนๆ แฟนคลับ และติดตามอัปเดตล่าสุดได้ในเซิร์ฟเวอร์ Discord
                    ของ シュークリーム!
                  </motion.h2>
                  <motion.a
                    key="countdown-group-link"
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3"
                    data-apply-default-transitions="false"
                    href={`${siteConfig.links.discord}?ref=choux-countdown`}
                    initial={{ opacity: 0, y: -12 }}
                    layoutId="countdown-group-link"
                    rel="noopener noreferrer"
                    target="_blank"
                    transition={{ duration: 1, delay: !isCompleted ? 0.2 : 0 }}
                  >
                    <button className="px-6 py-3 text-xl bg-amber-400 text-white rounded-full hover:bg-amber-500 active:scale-95 apply-default-transition active:duration-75!">
                      เข้าสู่เซิร์ฟเวอร์ Discord
                    </button>
                  </motion.a>
                </motion.div>
              )}
              <motion.h3
                key="countdown-by"
                className="text-4xl max-lg:text-3xl max-md:text-2xl max-sm:text-xl text-center countdown-by countdown-text opacity-0 absolute"
                data-apply-default-transitions="false"
                initial={{ opacity: 0 }}
                layoutId="countdown-by"
                transition={{ duration: 1, delay: 0.5 }}
              >
                Ponlponl123 Presents
              </motion.h3>
            </AnimatePresence>
          </div>
        </section>
      </main>
    );
  }

  return <RecapPage />;
}

export default Page;
