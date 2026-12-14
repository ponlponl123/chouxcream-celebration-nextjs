"use client";
import { AnimatePresence, motion } from "framer-motion";

export default function CountdownTimer({ days, hours, minutes, seconds }: any) {
  const counter =
    "Countdown timer showing days, hours, minutes and seconds remaining";

  return (
    <motion.div
      key="countdown-timer"
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center pb-[32vh]"
      data-apply-default-transitions="false"
      exit={{ opacity: 0, y: 12 }}
      initial={{ opacity: 0, y: -12 }}
      layoutId="countdown-timer"
      transition={{ duration: 0.64, delay: 0.2 }}
    >
      <span className="text-8xl max-lg:text-7xl max-md:text-6xl max-sm:text-5xl mb-12">
        🥯
      </span>
      <span className="my-6 text-5xl max-lg:text-4xl max-md:text-3xl max-sm:text-2xl">
        กำลังจะเริ่มในอีก
      </span>
      <div className="flex items-center justify-center">
        <div className="grid grid-flow-col gap-12 text-center auto-cols-max">
          <AnimatePresence mode="popLayout">
            {days > 0 && (
              <motion.div
                key="countdown-days"
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col"
                data-apply-default-transitions="false"
                exit={{ opacity: 0, y: -6 }}
                initial={{ opacity: 0, y: 6 }}
                layoutId="countdown-days"
                transition={{ duration: 0.32 }}
              >
                <span className="countdown font-mono text-8xl max-lg:text-7xl max-md:text-6xl max-sm:text-4xl">
                  <span
                    suppressHydrationWarning
                    aria-label={counter}
                    aria-live="polite"
                    data-apply-default-fonts="false"
                    style={{ "--value": days } as React.CSSProperties}
                  >
                    {days}
                  </span>
                </span>
                วัน
              </motion.div>
            )}
            {hours > 0 && (
              <motion.div
                key="countdown-hours"
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col"
                data-apply-default-transitions="false"
                exit={{ opacity: 0, y: -6 }}
                initial={{ opacity: 0, y: 6 }}
                layoutId="countdown-hours"
                transition={{ duration: 0.32 }}
              >
                <span className="countdown font-mono text-8xl max-lg:text-7xl max-md:text-6xl max-sm:text-4xl">
                  <span
                    suppressHydrationWarning
                    aria-label={counter}
                    aria-live="polite"
                    data-apply-default-fonts="false"
                    style={{ "--value": hours } as React.CSSProperties}
                  >
                    {hours}
                  </span>
                </span>
                ชั่วโมง
              </motion.div>
            )}
            {minutes > 0 && (
              <motion.div
                key="countdown-minutes"
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col"
                data-apply-default-transitions="false"
                exit={{ opacity: 0, y: -6 }}
                initial={{ opacity: 0, y: 6 }}
                layoutId="countdown-minutes"
                transition={{ duration: 0.32 }}
              >
                <span className="countdown font-mono text-8xl max-lg:text-7xl max-md:text-6xl max-sm:text-4xl">
                  <span
                    suppressHydrationWarning
                    aria-label={counter}
                    aria-live="polite"
                    data-apply-default-fonts="false"
                    style={{ "--value": minutes } as React.CSSProperties}
                  >
                    {minutes}
                  </span>
                </span>
                นาที
              </motion.div>
            )}
            <div className="flex flex-col">
              <span className="countdown font-mono text-8xl max-lg:text-7xl max-md:text-6xl max-sm:text-4xl">
                <span
                  suppressHydrationWarning
                  aria-label={counter}
                  aria-live="polite"
                  data-apply-default-fonts="false"
                  style={{ "--value": seconds } as React.CSSProperties}
                >
                  {seconds}
                </span>
              </span>
              วินาที
            </div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
