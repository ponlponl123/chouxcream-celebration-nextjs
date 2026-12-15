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
    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
    };

    if (win.requestIdleCallback) {
      win.requestIdleCallback(() => ScrollTrigger.refresh(), { timeout: 600 });
    } else {
      ScrollTrigger.refresh();
    }
  }, 600);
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

    if (!node) return;

    let timerId: number | undefined;
    let idleId: number | undefined;
    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const mount = () => {
      React.startTransition(() => {
        setMounted(true);
      });
    };

    if (typeof delayMs === "number") {
      timerId = window.setTimeout(() => {
        if (win.requestIdleCallback) {
          idleId = win.requestIdleCallback(mount, { timeout: 500 });
        } else {
          mount();
        }
      }, delayMs);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          if (timerId !== undefined) window.clearTimeout(timerId);
          if (idleId !== undefined) win.cancelIdleCallback?.(idleId);
          mount();
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(node);

    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId);
      if (idleId !== undefined) win.cancelIdleCallback?.(idleId);
      observer.disconnect();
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
