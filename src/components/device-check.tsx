"use client";
import React, { useEffect, useState } from "react";
import { RocketLaunchIcon } from "@phosphor-icons/react/dist/ssr/RocketLaunch";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";

import { Button } from "./ui/button";

function hasHardwareGpu(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      (canvas.getContext("webgl2") as WebGLRenderingContext | null) ||
      (canvas.getContext("webgl") as WebGLRenderingContext | null);

    if (!gl) return false;
    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");

    if (debugInfo) {
      const renderer = String(
        gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || "",
      ).toLowerCase();

      if (
        renderer.includes("swiftshader") ||
        renderer.includes("llvmpipe") ||
        renderer.includes("software")
      ) {
        return false;
      }
    }

    return true;
  } catch {
    return false;
  }
}

export function DeviceCheck({ children }: { children: React.ReactNode }) {
  const [unsupportedReason, setUnsupportedReason] = useState<string | null>(
    null,
  );
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const debugForceFail =
      process.env.NODE_ENV === "development" &&
      process.env.NEXT_PUBLIC_DEBUG_DEVICE_NOT_MET_MIN_REQ === "true";

    if (debugForceFail) {
      queueMicrotask(() =>
        setUnsupportedReason(
          "โหมดดีบัก: เปิดใช้งาน NEXT_PUBLIC_DEBUG_DEVICE_NOT_MET_MIN_REQ อยู่",
        ),
      );

      return;
    }

    const isMobileUA =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent,
      );
    const isSmallScreen = window.innerWidth < 1024;
    const gpuOk = hasHardwareGpu();

    if (isMobileUA || isSmallScreen) {
      queueMicrotask(() =>
        setUnsupportedReason(
          "หน้านี้ถูกออกแบบมาสำหรับใช้งานบนคอมพิวเตอร์ (หน้าจอกว้าง 1024px ขึ้นไป) เท่านั้น",
        ),
      );
    } else if (!gpuOk) {
      queueMicrotask(() =>
        setUnsupportedReason(
          "จำเป็นต้องเปิดใช้งานการเร่งความเร็วด้วยฮาร์ดแวร์ (GPU / WebGL) เพื่อประสบการณ์ที่ลื่นไหล",
        ),
      );
    }
  }, []);

  if (unsupportedReason && !dismissed) {
    return (
      <main className="min-h-screen w-full flex flex-col items-center justify-center p-6 text-center gap-5 bg-background text-foreground">
        <div className="max-w-md flex flex-col items-center gap-4">
          <RocketLaunchIcon size={64} weight="bold" />
          <h1 className="text-4xl font-bold">อุปกรณ์ไม่รองรับการใช้งาน</h1>
          <p className="text-lg text-foreground/75">{unsupportedReason}</p>
          <p className="text-base text-foreground/60">
            กรุณาเปิดหน้านี้บนเบราว์เซอร์คอมพิวเตอร์ที่เปิดใช้งาน Hardware Acceleration
          </p>
          <div className="flex gap-3 mt-2">
            <Button
              className="px-4 py-2 mt-1 text-sm h-max rounded-lg"
              type="button"
              variant="outline"
              onClick={() => setDismissed(true)}
            >
              <WarningIcon
                className="mr-1.5 text-amber-600"
                size={32}
                weight="bold"
              />
              เข้าใช้งานต่อ
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
