"use client";
import React from "react";
import Countdown from "react-countdown";
import { AnimatePresence, motion } from "framer-motion";
import { DiscordLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { gsap } from "gsap";

import RecapPage from "./recap/2026/page";

import CountdownRenderer from "@/app/countdown";
import { dateBuilder } from "@/lib/utils";
import {
  debugDate,
  getBangkokYear,
  getCelebrationDateString,
} from "@/config/date";
import GhostFibers from "@/components/GhostFibers";

function Page() {
  const initialTarget = React.useMemo(() => {
    const year = getBangkokYear();

    return process.env.NODE_ENV === "development" &&
      process.env.NEXT_PUBLIC_DEBUG_DATE === "true"
      ? dateBuilder(year, debugDate).getTime()
      : new Date(getCelebrationDateString(year)).getTime();
  }, []);

  const [targetTime, setTargetTime] = React.useState<number>(initialTarget);
  const [clockOffset, setClockOffset] = React.useState<number>(0);
  const [timeleft, setTimeleft] = React.useState<number>(
    () => initialTarget - Date.now(),
  );
  const [isCompleted, setIsCompleted] = React.useState<boolean>(timeleft <= 0);
  const [showRecap, setShowRecap] = React.useState<boolean>(timeleft <= 0);

  React.useEffect(() => {
    let active = true;

    fetch("/api/countdown", { cache: "no-store" })
      .then((res) => res.json())
      .then((data: { targetTime: number; serverNow: number }) => {
        if (!active || !data?.targetTime || !data?.serverNow) return;
        const offset = data.serverNow - Date.now();
        const remaining = data.targetTime - (Date.now() + offset);

        setClockOffset(offset);
        setTargetTime(data.targetTime);
        setTimeleft(remaining);
        setIsCompleted(remaining <= 0);
        setShowRecap(remaining <= 0);
      })
      .catch(() => {});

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
        <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10 h-full">
          <motion.div
            initial={{opacity:0}}
            animate={{opacity: timeleft > 10 * 1000 ? 1 : 0}}
            className="absolute inset-0">
            <GhostFibers
                glowColor="#ffeab3"
                layers={3}
                twist={1.2}
                threads={72}
                fiberStyle="dots"
                depthOfField={0.85}
                hoverEffect="focus"
                intro
                mouseInteraction
                lineColor="#eab308"
                secondaryColor="#ffecb4"
                gradient="depth"
                waves={1}
                volume={0.7}
                spread={1}
                scale={1}
                rotation={18}
                perspective={0.65}
                density={1}
                thickness={1}
                tips={0}
                foldGlow={1}
                speed={0.15}
                flow={0.1}
                rollSpeed={0.15}
                focusDepth={0}
                particles={0.5}
                sparkle={0.5}
                glow={0.8}
                brightness={1}
                vignette={0.3}
                grain={0.06}
                mouseStrength={1}
                pulseOnClick
                lightMode={false}
            />
          </motion.div>
          <div className="flex flex-col max-w-xl text-center items-center justify-center gap-1">
            <AnimatePresence
              key="countdown-timer-container"
              initial={true}
              mode="popLayout"
            >
              {timeleft > 60 * 1000 && (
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
                    transition={{ duration: 1, delay: !isCompleted ? 0.1 : 0 }}
                  >
                    Join us on Dec 22, {new Date().getFullYear()} for a special
                    celebration!
                  </motion.h2>
                  <motion.a
                    key="countdown-link"
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 countdown-text"
                    data-apply-default-transitions="false"
                    href="https://ponl.link/chouxcream-youtube"
                    initial={{ opacity: 0, y: -12 }}
                    layoutId="countdown-link"
                    rel="noopener noreferrer"
                    target="_blank"
                    transition={{ duration: 1, delay: !isCompleted ? 0.2 : 0 }}
                  >
                    <button className="px-6 py-3 text-xl bg-amber-400 text-white rounded-full hover:bg-amber-500 active:scale-95 apply-default-transition active:duration-75!">
                      Subscribe
                    </button>
                  </motion.a>
                </motion.div>
              )}
              {!isCompleted && (
                <motion.div
                  key="completionist"
                  animate={{ opacity: 1, scale: 1 }}
                  data-apply-default-transitions="false"
                  exit={{ opacity: 0, scale: 0.8 }}
                  initial={{ opacity: 1, scale: 1 }}
                  layoutId="countdown-completionist"
                  transition={{ duration: 1 }}
                  className="mt-48"
                >
                  <Countdown
                    key={targetTime}
                    date={targetTime}
                    now={() => Date.now() + clockOffset}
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
                    Join a community group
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
                    Connect with other fans and get the latest updates on our
                    Discord server!
                  </motion.h2>
                  <motion.a
                    key="countdown-group-link"
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3"
                    data-apply-default-transitions="false"
                    href="https://ponl.link/chouxcream-disgd"
                    initial={{ opacity: 0, y: -12 }}
                    layoutId="countdown-group-link"
                    rel="noopener noreferrer"
                    target="_blank"
                    transition={{ duration: 1, delay: !isCompleted ? 0.2 : 0 }}
                  >
                    <button className="px-6 py-3 text-xl bg-amber-400 text-white rounded-full hover:bg-amber-500 active:scale-95 apply-default-transition active:duration-75!">
                      Browse the Discord Server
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
