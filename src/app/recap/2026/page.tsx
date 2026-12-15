"use client";
import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);
import { TConductorInstance } from "react-canvas-confetti/dist/types/index";
import Fireworks from "react-canvas-confetti/dist/presets/fireworks";
import {
  GitMergeIcon,
  HeartIcon,
  InfoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { AnimatePresence, motion } from "framer-motion";
import { twMerge } from "tailwind-merge";
import { Button } from "@heroui/button";

import "@/styles/recap-2026.css";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ConfettiIcon } from "@phosphor-icons/react/dist/ssr/Confetti";
import { MouseScrollIcon } from "@phosphor-icons/react/dist/ssr/MouseScroll";
import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic";
import { StarIcon } from "@phosphor-icons/react/dist/ssr/Star";
import {
  CopyButton,
  CopyButtonIcon,
} from "@animate-ui/react/primitives/buttons/copy";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { ShareFatIcon } from "@phosphor-icons/react/dist/ssr/ShareFat";
import { Shine } from "@animate-ui/react/primitives/effects/shine";

import HeroLanding from "./components/hero-landing";

const Mail = dynamic(() => import("./components/mail"), { ssr: false });
const Section1 = dynamic(
  () => import("./components/section1").then((m) => m.Section1),
  { ssr: false },
);
const Section2 = dynamic(
  () => import("./components/section2").then((m) => m.Section2),
  { ssr: false },
);
const Section3 = dynamic(
  () => import("./components/section3").then((m) => m.Section3),
  { ssr: false },
);
const Section4 = dynamic(
  () => import("./components/section4").then((m) => m.Section4),
  { ssr: false },
);
const Section5 = dynamic(
  () => import("./components/section5").then((m) => m.Section5),
  { ssr: false },
);
const Section6 = dynamic(
  () => import("./components/section6").then((m) => m.Section6),
  { ssr: false },
);
const Section7 = dynamic(
  () => import("./components/section7").then((m) => m.Section7),
  { ssr: false },
);
const FireworksBackground = dynamic(
  () =>
    import("@/components/animate-ui/backgrounds/fireworks").then(
      (m) => m.FireworksBackground,
    ),
  { ssr: false },
);
const HelpfulRating = dynamic(
  () => import("@/components/kokonutui/helpful-rating"),
  { ssr: false },
);

import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { LazySection } from "@/components/lazy-section";
import { siteConfig } from "@/config/site";
import { calcGrowthPercent } from "@/lib/utils";
import { MessageSquareHeart } from "@/components/animate-ui/icons/hugeicons/message-square-heart";

function Page() {
  const controller = useRef<TConductorInstance | null>(null);
  const [isContentReady, setIsContentReady] = React.useState(false);
  const [showSections, setShowSections] = React.useState(false);
  const [isMailHovered, setIsMailHovered] = React.useState(false);
  const [isRatingOpen, setIsRatingOpen] = React.useState(false);
  const [showEndOverlay, setShowEndOverlay] = React.useState(false);
  const pageEnteredAtRef = useRef<number>(0);

  React.useEffect(() => {
    if (!isContentReady || showSections) return;
    const unlock = () => {
      React.startTransition(() => {
        setShowSections(true);
      });
    };
    const id = window.setTimeout(unlock, 5200);

    window.addEventListener("wheel", unlock, { once: true, passive: true });
    window.addEventListener("touchstart", unlock, {
      once: true,
      passive: true,
    });

    return () => {
      window.clearTimeout(id);
      window.removeEventListener("wheel", unlock);
      window.removeEventListener("touchstart", unlock);
    };
  }, [isContentReady, showSections]);

  React.useEffect(() => {
    pageEnteredAtRef.current = Date.now();
    try {
      if (!sessionStorage.getItem("cc_site_start")) {
        sessionStorage.setItem("cc_site_start", String(Date.now()));
      }
      const raw = sessionStorage.getItem("cc_path_history");
      const history: string[] = raw ? JSON.parse(raw) : [];
      const currentPath = window.location.pathname;

      if (history[history.length - 1] !== currentPath) {
        history.push(currentPath);
        sessionStorage.setItem(
          "cc_path_history",
          JSON.stringify(history.slice(-15)),
        );
      }
    } catch {}
  }, []);
  const [hearts, setHearts] = React.useState<
    { id: number; x: number; color: string }[]
  >([]);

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
      let cachedMaxScroll = 0;
      let cachedSnapTops: number[] = [];

      const updateSnapCache = () => {
        cachedMaxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        const scrollY = window.scrollY;
        const nodes =
          document.querySelectorAll<HTMLElement>("#section-2 section");

        cachedSnapTops = Array.from(nodes, (el) =>
          Math.max(
            0,
            Math.min(cachedMaxScroll, scrollY + el.getBoundingClientRect().top),
          ),
        );
      };

      updateSnapCache();
      window.addEventListener("resize", updateSnapCache, { passive: true });
      ScrollTrigger.addEventListener("refresh", updateSnapCache);

      const onWheel = (e: WheelEvent) => {
        e.preventDefault();
        if (isSnapping) return;

        const maxScroll = cachedMaxScroll;
        const nextY = Math.max(0, Math.min(maxScroll, targetY + e.deltaY));
        const snapTops = cachedSnapTops;

        if (snapTops.length > 0) {
          const scrollingDown = e.deltaY > 0;
          const currentY = window.scrollY;
          const nearSnap = snapTops.some((t) => Math.abs(t - currentY) < 20);
          const threshold = window.innerHeight * 0.45;

          const targetSnap = scrollingDown
            ? snapTops.find(
                (top) =>
                  top > currentY + 10 && (nextY >= top - threshold || nearSnap),
              )
            : [...snapTops]
                .reverse()
                .find(
                  (top) =>
                    top < currentY - 10 &&
                    (nextY <= top + threshold || nearSnap),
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

      return () => {
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("resize", updateSnapCache);
        ScrollTrigger.removeEventListener("refresh", updateSnapCache);
      };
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
              transition={{ duration: 1, delay: 8 }}
            >
              <MouseScrollIcon size={20} weight="fill" />
              เลื่อนลงเพื่อดูสถิติและความทรงจำดีๆ ในปีนี้!
            </motion.span>
          </motion.main>
        )}
      </AnimatePresence>
      {showSections && (
        <div key="content">
            <div aria-label="First Impression" id="section-1">
              <LazySection delayMs={100} minHeight="100dvh">
                <Section1 />
              </LazySection>
            </div>
            <div aria-label="Special Moments" id="section-2">
              <LazySection delayMs={600} minHeight="300dvh">
                <Section2 />
              </LazySection>
            </div>
            <div
              aria-label="Quote &amp; Meme Board"
              className="z-1"
              id="section-3"
            >
              <LazySection delayMs={1200} minHeight="480dvh">
                <Section3 />
              </LazySection>
            </div>
            <div
              aria-label="Growth Comparison"
              className="[content-visibility:auto] [contain-intrinsic-size:112dvh]"
              id="section-4"
            >
              <LazySection delayMs={1800} minHeight="112dvh">
                <Section4 />
              </LazySection>
            </div>
            <div
              aria-label="Content Mix"
              className="[content-visibility:auto] [contain-intrinsic-size:112dvh]"
              id="section-5"
            >
              <LazySection delayMs={2400} minHeight="112dvh">
                <Section5 />
              </LazySection>
            </div>
            <div
              aria-label="Top 2026 Highlights by Views / Stream Length"
              id="section-6"
            >
              <LazySection delayMs={3000} minHeight="100dvh">
                <Section6 />
              </LazySection>
            </div>
            <div
              aria-label="test"
              className="[content-visibility:auto] [contain-intrinsic-size:100dvh]"
              id="section-7"
            >
              <LazySection
                delayMs={3800}
                minHeight="100dvh"
                rootMargin="400px 0px"
              >
                <Section7 />
              </LazySection>
            </div>
            <LazySection
              delayMs={4400}
              minHeight="120dvh"
              rootMargin="400px 0px"
            >
              <section
                key="section-stats"
                className="w-full py-12 z-10 apply-default-transition my-36"
              >
                <div className="text-center mb-16 flex flex-col">
                  <h1 className="text-3xl">สรุปข้อมูลปีนี้</h1>
                  <span className="text-base mt-3 text-muted-foreground">
                    ข้อมูล ณ{" "}
                    {new Date("12/15/2026 1:02 AM").toLocaleString("th", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 text-center">
                  {[
                    {
                      label: "ผู้ติดตาม",
                      value: { before: 3.57, after: 4.93 },
                      unit: "k",
                    },
                    {
                      label: "วิดีโอ (แบบยาว)",
                      value: { before: 1, after: 3 },
                      unit: "",
                    },
                    {
                      label: "Shorts (คลิปสั้น)",
                      value: { before: 27, after: 36 },
                      unit: "",
                    },
                    {
                      label: "ไลฟ์สาธารณะ",
                      value: { before: 140, after: 119 },
                      unit: "",
                    },
                    {
                      label: "ไลฟ์เมมเบอร์",
                      value: { before: 19, after: 20 },
                      unit: "",
                    },
                    {
                      label: "จำนวนไลฟ์ทั้งหมด",
                      value: { before: 159, after: 139 },
                      unit: "",
                    },
                    {
                      label: "จำนวนการรับชม",
                      value: { before: 69578, after: 240936 },
                      unit: "",
                    },
                    {
                      label: "ชั่วโมงไลฟ์สาธารณะ",
                      value: { before: 397.2, after: 330.5 },
                      unit: "h",
                    },
                    {
                      label: "ชั่วโมงไลฟ์เมมเบอร์",
                      value: { before: 71.0, after: 68.2 },
                      unit: "h",
                    },
                    {
                      label: "ชั่วโมงไลฟ์รวมปี 2026",
                      value: { before: 468.3, after: 398.7 },
                      unit: "h",
                      center: false,
                    },
                    {
                      label: "รอยยิ้ม",
                      value: "∞",
                      center: true,
                    },
                  ].map((stat, index) => (
                    <motion.div
                      key={index}
                      className={twMerge(
                        "flex flex-col items-center",
                        stat.center && "md:col-span-5",
                      )}
                      initial={{ opacity: 0, y: 20 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileInView={{ opacity: 1, y: 0 }}
                    >
                      <div className="text-4xl font-bold text-white mb-2 relative">
                        {typeof stat.value === "string" ||
                        typeof stat.value === "number" ? (
                          <>
                            {stat.value}
                            {stat.unit ?? ""}
                          </>
                        ) : (
                          <>
                            {new Intl.NumberFormat("en-US", {
                              useGrouping: true,
                            }).format(stat.value.after)}
                            {stat.unit}+
                            {(() => {
                              const pct = calcGrowthPercent(
                                stat.value.before,
                                stat.value.after,
                              );
                              const up = pct >= 0;

                              return (
                                <span
                                  className={twMerge(
                                    "text-xs font-medium px-1 py-0.5 rounded-sm block absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6",
                                    up
                                      ? "text-green-400 bg-green-500/20"
                                      : "text-muted-foreground bg-muted",
                                  )}
                                >
                                  {up ? "+" : ""}
                                  {pct.toFixed(2)}%
                                </span>
                              );
                            })()}
                          </>
                        )}
                      </div>
                      <span className="text-gray-400">{stat.label}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="w-dvw flex mt-12">
                  <span className="mx-auto w-full text-end max-w-4xl text-muted">
                    แหล่งที่มา Youtube: ChouxCream シュークリーム
                  </span>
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
              <section className="relative mt-96 mb-[48dvh] flex flex-col items-center justify-center w-dvw min-h-[50dvh]">
                <Magnetic range={1080} strength={0.12}>
                  <Shine asChild loop loopDelay={500}>
                    <Button
                      className="bg-zinc-900/80 text-lg py-4 h-max border-0 text-white hover:bg-zinc-800"
                      radius="full"
                      size="lg"
                      variant="bordered"
                      onPress={() => {
                        gsap.to(window, {
                          scrollTo: { y: 0, autoKill: true },
                          duration: 8.6,
                          ease: "power2.inOut",
                          onComplete: () => {
                            setTimeout(() => setShowEndOverlay(true), 960);
                          },
                        });
                      }}
                    >
                      <ConfettiIcon className="mr-2" size={24} weight="fill" />
                      สิ้นสุดปี 2026
                    </Button>
                  </Shine>
                </Magnetic>
                <p className="text-muted-foreground mt-12">
                  ปิดอัลบั้มปีนี้ และกลับไปฉลองวันเกิดด้วยกันอีกครั้ง
                </p>
              </section>
              <section
                key="section-forcontributions"
                className="relative w-dvw min-h-[50dvh] p-12 z-10 apply-default-transition"
              >
                <div className="absolute inset-0 mask-t-from-0 -z-1">
                  <FireworksBackground
                    className="absolute inset-0"
                    color={"white"}
                    population={1}
                  />
                </div>
                <div className="mx-auto flex flex-col items-center gap-3 w-max mt-56">
                  <h2 className="text-5xl font-medium">
                    ร่วมเติมเต็มความทรงจำในปีหน้า
                  </h2>
                  <p className="text-lg mb-12 text-muted-foreground text-center max-w-xl">
                    คำติชมของคุณจะช่วยปรับปรุง Recap ปีถัดไปให้น่าประทับใจยิ่งขึ้น
                  </p>
                  <Button
                    className="bg-linear-60 from-amber-400 to-amber-500"
                    onPress={() => setIsRatingOpen(true)}
                  >
                    <StarIcon size={16} weight="fill" />
                    ให้คะแนนความพึงพอใจ และข้อเสนอแนะ
                  </Button>
                  <Link
                    className="text-xs text-zinc-400 underline-offset-4 hover:text-zinc-200 hover:underline"
                    href="/api/recap/2026"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    ดู ChouxCreamii Recap 2026 สำหรับเด็กเนิร์ด
                  </Link>
                </div>
                <Dialog open={isRatingOpen} onOpenChange={setIsRatingOpen}>
                  <DialogContent className="sm:max-w-sm bg-zinc-900">
                    <HelpfulRating
                      className="bg-transparent! border-0 m-auto"
                      onSubmit={async (feedback) => {
                        const now = Date.now();
                        let siteStart = now;
                        let pathHistory: string[] = [window.location.pathname];

                        try {
                          siteStart = Number(
                            sessionStorage.getItem("cc_site_start") || now,
                          );
                          const raw = sessionStorage.getItem("cc_path_history");

                          if (raw) pathHistory = JSON.parse(raw);
                        } catch {}

                        let gpu = "unknown";

                        try {
                          const canvas = document.createElement("canvas");
                          const gl =
                            canvas.getContext("webgl") ||
                            canvas.getContext("experimental-webgl");

                          if (gl && gl instanceof WebGLRenderingContext) {
                            const dbg = gl.getExtension(
                              "WEBGL_debug_renderer_info",
                            );

                            gpu = dbg
                              ? String(
                                  gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL),
                                )
                              : String(gl.getParameter(gl.RENDERER));
                          }
                        } catch {}

                        const meta = {
                          pathname: window.location.pathname,
                          siteDurationMs: Math.max(0, now - siteStart),
                          pageDurationMs: Math.max(
                            0,
                            now - pageEnteredAtRef.current,
                          ),
                          pathHistory,
                          cpuCores: navigator.hardwareConcurrency ?? null,
                          ramGb:
                            (
                              navigator as Navigator & {
                                deviceMemory?: number;
                              }
                            ).deviceMemory ?? null,
                          gpu,
                          screen: `${window.screen.width}x${window.screen.height} (dpr ${window.devicePixelRatio})`,
                          viewport: `${window.innerWidth}x${window.innerHeight}`,
                          language: navigator.language,
                          timezone:
                            Intl.DateTimeFormat().resolvedOptions().timeZone,
                        };

                        const res = await fetch("/api/feedback", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ ...feedback, meta }),
                        });

                        if (!res.ok) {
                          const data = await res.json().catch(() => ({}));

                          throw new Error(
                            data?.error || "ส่งไม่สำเร็จ กรุณาลองใหม่",
                          );
                        }
                      }}
                    />
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span className="mx-auto inline-flex cursor-help items-center gap-1.5 rounded-full bg-zinc-800/60 px-3 py-1 text-xs text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-200">
                          <InfoIcon size={14} />
                          ความเป็นส่วนตัว &amp; ข้อมูลที่แนบไป
                        </span>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs text-xs leading-relaxed rounded-sm">
                        ระบบจะแนบข้อมูลทางเทคนิคพื้นฐาน (เช่น ประเภทอุปกรณ์ ขนาดหน้าจอ
                        และหน้าที่ใช้งานอยู่) เพื่อช่วยแก้บั๊กและป้องกันสแปมเท่านั้น —
                        ไม่มีการเก็บชื่อ ตัวตน หรือข้อมูลส่วนตัวใดๆ และไม่นำไปเผยแพร่ต่อ 💛
                      </TooltipContent>
                    </Tooltip>
                    <a
                      className="mx-auto text-[11px] text-zinc-500 underline-offset-4 transition-colors hover:text-zinc-300 hover:underline"
                      href={siteConfig.links.legal}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      เอกสารทางกฏหมาย
                    </a>
                  </DialogContent>
                </Dialog>
                <Magnetic
                  className="h-max mx-auto justify-items-center w-max py-6 mt-16 mb-8 grid! grid-cols-1 md:grid-cols-2 z-10"
                  range={640}
                  strength={0.02}
                >
                  <div className="w-full max-w-sm p-8 flex flex-col items-start justify-start gap-4 bg-zinc-900 rounded-2xl max-md:rounded-b-none md:rounded-r-none">
                    <GitMergeIcon size={32} weight="fill" />
                    <motion.h2
                      className="text-lg font-medium"
                      initial={{ opacity: 0, y: 20 }}
                      viewport={{ once: true }}
                      whileInView={{ opacity: 1, y: 0 }}
                    >
                      มีส่วนร่วมในการสร้าง ChouxCream Celebration ในปีหน้า! 🎉
                    </motion.h2>
                    <p className="-mt-2 text-sm text-foreground/60">
                      เรากำลังพัฒนา ChouxCream Recap ปี 2027 อยู่เลย, หากมีไอเดียเจ๋งๆ
                      อย่าลังเลที่จะแชร์กับเรา!
                    </p>
                    <Button
                      as={Link}
                      className="no-underline"
                      color="warning"
                      href={siteConfig.links.github}
                      radius="full"
                      rel="noreferrer"
                      size="md"
                      target="_blank"
                    >
                      Fork เลย!
                    </Button>
                  </div>
                  <div className="w-full max-w-sm p-8 flex flex-col items-start justify-start gap-4 bg-muted rounded-2xl max-md:rounded-t-none md:-ml-7">
                    <ConfettiIcon size={32} weight="fill" />
                    <motion.h2
                      className="text-lg font-medium"
                      initial={{ opacity: 0, y: 20 }}
                      viewport={{ once: true }}
                      whileInView={{ opacity: 1, y: 0 }}
                    >
                      ย้อนกลับไปดู ChouxCream Celebration 2025
                    </motion.h2>
                    <p className="-mt-2 text-sm text-foreground/60">
                      เราได้สร้าง Recap ของปี 2025 ไว้แล้ว,
                      หากคุณอยากย้อนกลับไปดูความทรงจำดีๆ สามารถเข้าไปดูได้เลย!
                    </p>
                    <Button
                      as={Link}
                      className="no-underline"
                      color="warning"
                      href={"/recap/2025"}
                      radius="full"
                      size="md"
                      variant="flat"
                    >
                      ไปเลย!
                    </Button>
                  </div>
                </Magnetic>
                <div className="w-full p-6 flex items-center justify-center">
                  <CopyButton
                    aria-label="Copy"
                    className="py-3 px-5 bg-primary text-primary-foreground rounded-4xl flex items-center justify-center gap-3 text-sm"
                    content={
                      "https://ponl.link/chouxcream-celebration?ref=shared-recap-" +
                      new Date().getFullYear()
                    }
                  >
                    <CopyButtonIcon
                      copiedIcon={<CheckIcon size={18} weight="bold" />}
                      icon={<ShareFatIcon size={18} weight="bold" />}
                    />
                    แชร์ ChouxCreamii Recap {new Date().getFullYear()}
                  </CopyButton>
                </div>
              </section>
            </LazySection>
          </div>
      )}
      <AnimatePresence>
        {showEndOverlay && (
          <motion.div
            key="end-overlay-backdrop"
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 backdrop-blur-md p-8"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <FireworksBackground
              className="absolute inset-0 -z-1 pointer-events-none"
              color={"white"}
              population={1}
            />
            <span className="opacity-40 absolute bottom-6 text-sm">
              Made with 💛 by Ponlponl123
            </span>
            <Button
              isIconOnly
              aria-label="ปิด"
              className="fixed top-6 right-6 z-50 bg-zinc-900/80 text-white"
              radius="full"
              size="sm"
              variant="flat"
              onPress={() => setShowEndOverlay(false)}
            >
              ✕
            </Button>
            <motion.div
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              className="flex flex-col items-center gap-6 w-full max-w-4xl"
              exit={{ opacity: 0, y: 24, scale: 0.98, filter: "blur(4px)" }}
              initial={{ opacity: 0, y: 36, scale: 0.97, filter: "blur(6px)" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <MessageSquareHeart animate loop loopDelay={1000} size={64} />
              <h2 className="text-5xl -mt-3 font-medium">
                ร่วมเติมเต็มความทรงจำในปีหน้า
              </h2>
              <p className="text-lg -mt-3 text-muted-foreground text-center max-w-xl">
                คำติชมของคุณจะช่วยปรับปรุง Recap ปีถัดไปให้น่าประทับใจยิ่งขึ้น
              </p>
              <Button
                className="bg-linear-60 from-amber-400 to-amber-500"
                onPress={() => setIsRatingOpen(true)}
              >
                <StarIcon size={16} weight="fill" />
                ให้คะแนนความพึงพอใจ และข้อเสนอแนะ
              </Button>
              <Link
                className="text-xs text-zinc-400 underline-offset-4 hover:text-zinc-200 hover:underline"
                href="/api/recap/2026"
                rel="noopener noreferrer"
                target="_blank"
              >
                ดู ChouxCreamii Recap 2026 สำหรับเด็กเนิร์ด
              </Link>
              <Magnetic
                className="h-max mx-auto justify-items-center w-max py-6 mt-6 mb-4 grid! grid-cols-1 md:grid-cols-2 z-10"
                range={640}
                strength={0.02}
              >
                <div className="w-full max-w-sm p-8 flex flex-col items-start justify-start gap-4 bg-zinc-900 rounded-2xl max-md:rounded-b-none md:rounded-r-none">
                  <GitMergeIcon size={32} weight="fill" />
                  <h2 className="text-lg font-medium">
                    มีส่วนร่วมในการสร้าง ChouxCream Celebration ในปีหน้า! 🎉
                  </h2>
                  <p className="-mt-2 text-sm text-foreground/60">
                    เรากำลังพัฒนา ChouxCream Recap ปี 2027 อยู่เลย, หากมีไอเดียเจ๋งๆ
                    อย่าลังเลที่จะแชร์กับเรา!
                  </p>
                  <Button
                    as={Link}
                    className="no-underline"
                    color="warning"
                    href={siteConfig.links.github}
                    radius="full"
                    rel="noreferrer"
                    size="md"
                    target="_blank"
                  >
                    Fork เลย!
                  </Button>
                </div>
                <div className="w-full max-w-sm p-8 flex flex-col items-start justify-start gap-4 bg-muted rounded-2xl max-md:rounded-t-none md:-ml-7">
                  <ConfettiIcon size={32} weight="fill" />
                  <h2 className="text-lg font-medium">
                    ย้อนกลับไปดู ChouxCream Celebration 2025
                  </h2>
                  <p className="-mt-2 text-sm text-foreground/60">
                    เราได้สร้าง Recap ของปี 2025 ไว้แล้ว,
                    หากคุณอยากย้อนกลับไปดูความทรงจำดีๆ สามารถเข้าไปดูได้เลย!
                  </p>
                  <Button
                    as={Link}
                    className="no-underline"
                    color="warning"
                    href={"/recap/2025"}
                    radius="full"
                    size="md"
                    variant="flat"
                  >
                    ไปเลย!
                  </Button>
                </div>
              </Magnetic>
              <div className="w-full p-2 flex items-center justify-center">
                <CopyButton
                  aria-label="Copy"
                  className="py-3 px-5 bg-primary text-primary-foreground rounded-4xl flex items-center justify-center gap-3 text-sm"
                  content={
                    "https://ponl.link/chouxcream-celebration?ref=shared-recap-" +
                    new Date().getFullYear()
                  }
                >
                  <CopyButtonIcon
                    copiedIcon={<CheckIcon size={18} weight="bold" />}
                    icon={<ShareFatIcon size={18} weight="bold" />}
                  />
                  แชร์ ChouxCreamii Recap {new Date().getFullYear()}
                </CopyButton>
              </div>
            </motion.div>
          </motion.div>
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
    </div>
  );
}

export default Page;
