"use client";

import React, { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let refreshTimer: number | undefined;

function scheduleScrollTriggerRefresh() {
  if (refreshTimer !== undefined) {
    window.clearTimeout(refreshTimer);
  }
  refreshTimer = window.setTimeout(() => {
    refreshTimer = undefined;
    ScrollTrigger.refresh();
  }, 250);
}

interface LazySectionProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  minHeight?: string;
  rootMargin?: string;
}

export function LazySection({
  children,
  className,
  delayMs,
  minHeight = "100dvh",
  rootMargin = "1600px 0px",
}: LazySectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (mounted) return;
    const node = ref.current;
    let timerId: number | undefined;

    const mount = () => {
      React.startTransition(() => {
        setMounted(true);
      });
    };

    if (typeof delayMs === "number") {
      timerId = window.setTimeout(mount, delayMs);
    }

    const observer = node
      ? new IntersectionObserver(
          (entries) => {
            if (entries[0]?.isIntersecting) {
              if (timerId !== undefined) window.clearTimeout(timerId);
              mount();
              observer.disconnect();
            }
          },
          { rootMargin },
        )
      : null;

    if (node && observer) observer.observe(node);

    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
      observer?.disconnect();
    };
  }, [delayMs, mounted, rootMargin]);

  useEffect(() => {
    if (!mounted) return;
    scheduleScrollTriggerRefresh();
  }, [mounted]);

  return (
    <div
      ref={ref}
      className={className}
      style={mounted ? undefined : { minHeight }}
    >
      {mounted ? children : null}
    </div>
  );
}
