"use client";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import React, { useEffect, useRef } from "react";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

gsap.registerPlugin(SplitText);

function HeroLanding({ onContentReady }: { onContentReady?: () => void }) {
  const introTlRef = useRef<any>(null);
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const [isIntroPlaying, setIsIntroPlaying] = React.useState(false);
  const [isIntroPlayed, setIsIntroPlayed] = React.useState(false);
  const [isContentReady, setIsContentReady] = React.useState(false);
  const [isIntroVideoFailed, setIsIntroVideoFailed] = React.useState(false);
  const hasTransitionedRef = useRef(false);

  useEffect(() => {
    const introVideo = introVideoRef.current;

    if (!introVideo) {
      setIsIntroVideoFailed(true);

      return;
    }

    introTlRef.current = gsap.timeline();

    if (
      process.env.NODE_ENV === "development" &&
      process.env.NEXT_PUBLIC_DEVELOPMENT_SKIP_INTRO === "true"
    ) {
      introVideo.classList.add("hidden");
      introTlRef.current?.to("body", {
        overflowY: "auto",
        overflowX: "hidden",
        duration: 0,
      });
      queueMicrotask(() => {
        setIsIntroPlayed(true);
        setIsContentReady(true);
        onContentReady && onContentReady();
      });

      return;
    }

    introTlRef.current.to("body", { overflow: "hidden", duration: 0 });

    introVideo.play().catch((error) => {
      setIsIntroVideoFailed(true);
      console.error("Error playing intro video:", error);
    });

    introVideo.addEventListener("playing", () => {
      setIsIntroPlaying(true);
    });

    const handleIntroEnded = () => {
      if (hasTransitionedRef.current) return;
      hasTransitionedRef.current = true;
      queueMicrotask(() => setIsIntroPlayed(true));

      introVideo.classList.add("hidden");
      setTimeout(() => {
        introTlRef.current?.to("body", {
          overflowY: "auto",
          overflowX: "hidden",
          duration: 0,
        });
        setIsContentReady(true);
        onContentReady && onContentReady();
      }, 3000);
    };

    introVideo.addEventListener("ended", handleIntroEnded);

    return () => {
      introVideo.removeEventListener("ended", handleIntroEnded);
      introTlRef.current?.kill?.();
      introTlRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (isContentReady) {
      const hbd_text = SplitText.create(".text-hbd-title", {
        type: "chars",
      });
      const choux_text = SplitText.create(".text-chouxcream-title", {
        type: "chars",
      });
      const anniversary_text = SplitText.create(".text-chouxcream-aniversary", {
        type: "chars",
      });

      gsap
        .timeline()
        .from(hbd_text.chars, {
          duration: 1,
          y: 6,
          filter: "blur(4px)",
          autoAlpha: 0,
          stagger: 0.06,
        })
        .from(choux_text.chars, {
          duration: 0.8,
          filter: "blur(4px)",
          x: 12,
          autoAlpha: 0,
          stagger: 0.12,
        })
        .from(anniversary_text.chars, {
          duration: 0.8,
          filter: "blur(4px)",
          y: 6,
          autoAlpha: 0,
          stagger: 0.06,
        });

      return () => {
        hbd_text.revert();
        choux_text.revert();
        anniversary_text.revert();
      };
    }
  }, [isContentReady]);

  return (
    <>
      {isIntroVideoFailed && (
        <AlertDialog open={true}>
          <AlertDialogContent className="rounded-lg">
            <AlertDialogHeader>
              <AlertDialogMedia className="rounded-md bg-amber-400/10">
                <WarningIcon className="text-amber-400" />
              </AlertDialogMedia>
              <AlertDialogTitle>Failed to ref video</AlertDialogTitle>
              <AlertDialogDescription>
                The intro video failed to load or incorrectly mount to React.
                Please reload the page to try again.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogAction
                className="rounded-md!"
                onClick={() => window.location.reload()}
              >
                Reload page
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
      <div
        key="video-container"
        className="absolute w-dvw h-screen pointer-events-none z-50"
      >
        <video
          key="background-video-intro"
          ref={introVideoRef}
          muted
          playsInline
          className="absolute top-0 left-0 size-full object-cover z-50 bg-black"
        >
          <source
            src="https://static.ponlponl123.com/h.264/chouxproject/Comp%203.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
        {!(
          process.env.NODE_ENV === "development" &&
          process.env.NEXT_PUBLIC_DEVELOPMENT_SKIP_INTRO === "true"
        ) && (
          <div
            className={twMerge(
              "absolute top-0 left-0 w-full h-full z-40 transition-opacity duration-[3s]",
              isIntroPlaying && "bg-white",
              isIntroPlayed && "opacity-0 pointer-events-none",
            )}
          />
        )}
        <div className="hero-bg-parallax absolute inset-0 z-30 overflow-hidden pointer-events-none">
          <motion.div
            key="polaroids-intro-container"
            animate={isIntroPlayed && { scale: 1 }}
            className={twMerge(
              "absolute top-0 left-0 size-full transition-opacity duration-[3s] overflow-hidden mask-gradient blur-[2px] saturate-150 brightness-50",
              !isIntroPlayed && "opacity-0 pointer-events-none",
            )}
            initial={{ scale: 1.32 }}
            transition={{ duration: 4.8, delay: 1, ease: "easeOut" }}
          >
            <div
              className="absolute top-0 left-0 w-full h-full pointer-events-none saturate-75 brightness-50"
              style={{
                background:
                  "url('/2026/pattern-3371709_1280.jpg') center/cover no-repeat",
              }}
            />
            {[
              {
                from: {
                  x: 6,
                  y: 140,
                  rotateZ: 32,
                },
                to: {
                  x: 9,
                  y: 18,
                  rotateZ: -12,
                },
                image:
                  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260528-_WuHxKes44A-live-280.jpg",
                aspect: "square",
              },
              {
                from: {
                  x: 6,
                  y: 140,
                  rotateZ: -32,
                },
                to: {
                  x: 6,
                  y: 64,
                  rotateZ: 12,
                },
                image:
                  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260911-6Si7e7qmgmA-live-1598.jpg",
                aspect: "square",
                scale: 1.04,
              },
              {
                from: {
                  x: 57,
                  y: 140,
                  rotateZ: -32,
                },
                to: {
                  x: 81,
                  y: 14,
                  rotateZ: 28,
                },
                image:
                  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20261008-thM8EQ1vJ3o-live-1571.jpg",
                aspect: "square",
                scale: 0.94,
              },
              {
                from: {
                  x: 54,
                  y: 140,
                  rotateZ: 32,
                },
                to: {
                  x: 43,
                  y: 13,
                  rotateZ: 4,
                },
                image:
                  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260110-sJGtTP-IT5c-vid-1865.jpg",
                aspect: "video",
                scale: 0.78,
              },
              {
                from: {
                  x: 32,
                  y: 140,
                  rotateZ: -32,
                },
                to: {
                  x: 17,
                  y: 50,
                  rotateZ: -5,
                },
                image:
                  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260430-2qFYsZNLYLw-live-196.jpg",
                aspect: "square",
                scale: 0.95,
              },
              {
                from: {
                  x: 54,
                  y: 140,
                  rotateZ: 32,
                },
                to: {
                  x: 91,
                  y: 89,
                  rotateZ: -2,
                },
                image:
                  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260913-WcrMjCSDyYI-vid-204.jpg",
                aspect: "video",
                scale: 0.9,
              },
              {
                from: {
                  x: 89,
                  y: 140,
                  rotateZ: -32,
                },
                to: {
                  x: 94,
                  y: 46,
                  rotateZ: -16,
                },
                image:
                  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20261029-hqrZu_yg2Ls-live-299.jpg",
                aspect: "square",
              },
              {
                from: {
                  x: 27,
                  y: 140,
                  rotateZ: 32,
                },
                to: {
                  x: 34,
                  y: 80,
                  rotateZ: 6,
                },
                image:
                  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20260826-4aMAi9WsN-Q-live-168.jpg",
                aspect: "video",
                scale: 0.91,
              },
              {
                from: {
                  x: 27,
                  y: 140,
                  rotateZ: 32,
                },
                to: {
                  x: 50,
                  y: 77,
                  rotateZ: -3,
                },
                image:
                  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20261125-oPnX5GJPrm4-live-154.jpg",
                aspect: "square",
                scale: 0.97,
              },
              {
                from: {
                  x: 89,
                  y: 140,
                  rotateZ: -32,
                },
                to: {
                  x: 73,
                  y: 70,
                  rotateZ: -8,
                },
                image:
                  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20261129-beLzwg3a1ig-live-249.jpg",
                aspect: "square",
              },
              {
                from: {
                  x: 58,
                  y: 140,
                  rotateZ: 32,
                },
                to: {
                  x: 65,
                  y: 42,
                  rotateZ: 4,
                },
                image:
                  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/thumbnails/jpg/20261011-dRP-gwEWWhs-live-774.jpg",
                aspect: "square",
                scale: 0.9,
              },
              {
                from: {
                  x: 50,
                  y: 140,
                  rotateZ: 32,
                },
                to: {
                  x: 43,
                  y: 49,
                  rotateZ: -2,
                },
                image:
                  "https://static.ponlponl123.com/images/private/chouxcreamii/recap/2026/events/YOUTUBE_28.png",
                aspect: "video",
                scale: 1.24,
              },
            ].map((item, index) => {
              return (
                isIntroPlayed && (
                  <motion.div
                    key={"polaroid-" + index}
                    animate={{
                      opacity: 1,
                      scale: item?.scale || 1,
                      x: item.to.x + "vw",
                      y: item.to.y + "vh",
                      rotateZ: item.to.rotateZ,
                    }}
                    className={twMerge(
                      "absolute top-0 left-0 pointer-events-none bg-white p-3 pb-16 shadow-xl brightness-75 -translate-1/2 transition-size duration-1600 ease-in-out",
                      item.aspect === "video" &&
                        "sm:w-[26vw] max-sm:min-w-sm sm:min-w-md aspect-video",
                      item.aspect === "square" &&
                        "min-w-48 sm:w-[13vw] max-w-80",
                    )}
                    initial={{
                      opacity: 0,
                      scale: 1.1,
                      x: item.from.x + "vw",
                      y: item.from.y + "vh",
                      rotateZ: item.from.rotateZ,
                    }}
                    transition={{
                      duration: 1.6,
                      delay: 0.72 + index * 0.36,
                      ease: "easeInOut",
                      type: "tween",
                    }}
                  >
                    <img
                      alt={`Polaroid #${index}`}
                      className={twMerge(
                        "w-full h-full object-cover bg-black",
                        item.aspect === "video" && "aspect-video",
                        item.aspect === "square" && "aspect-square",
                      )}
                      src={item.image}
                    />
                  </motion.div>
                )
              );
            })}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-radial to-black/60 from-white/40" />
            <div className="absolute top-0 right-[27vw] translate-1/2 w-[64vw] h-[32vh] -rotate-32 pointer-events-none bg-radial to-transparent from-amber-500/60 brightness-125 bg-blend-lighten blur-[128px]" />
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default HeroLanding;
