"use client";
import { GithubLogoIcon, HouseIcon } from "@phosphor-icons/react/dist/ssr";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import React from "react";

import Sidebar from "@/components/dev/sidebar";
import { HandWavingIcon } from "@phosphor-icons/react/dist/ssr/HandWaving";

function DebuggerLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref");

  const allowedOnly = ["/debug/workspace", "/debug/contributors"];
  const isRefAllowed =
    ref ===
      process.env?.NEXT_PUBLIC_DEVELOPMENT_WORKSPACE_PUBLIC_ACCESS_TOKEN ||
    ref === "choux-edgy";

  if (
    process.env.NODE_ENV === "development" &&
    (!isRefAllowed || (isRefAllowed && !allowedOnly.includes(pathname)))
  )
    return (
      <main>
        <div className="flex flex-col items-center justify-center h-screen">
          <img src="/1261930658469777519.webp" alt="ChouxCreamii Nani" />
          <h1 className="text-4xl font-bold mt-4">หน้านี้น่ะนะ ชึบๆ</h1>
          <p className="text-xl mt-2">
            สำหรับการ Debug เท่านั้น (Not available on production)
          </p>
          <div className="flex items-center justify-center mt-6 gap-3">
            <Link className="no-underline" href="/">
              <button className="px-4 py-3 bg-amber-400 text-white flex items-center rounded-full hover:bg-amber-500 active:scale-95 apply-default-transition active:duration-75!">
                <HouseIcon className="mr-2" size={16} weight="fill" />
                กลับหน้าแรก
              </button>
            </Link>
            <span className="text-sm text-foreground/20">หรือ</span>
            <Link
              className="no-underline"
              href="https://github.com/ponlponl123/chouxcream-celebration-nextjs"
            >
              <button className="px-4 py-3 bg-amber-400 text-white flex items-center rounded-full hover:bg-amber-500 active:scale-95 apply-default-transition active:duration-75!">
                <GithubLogoIcon className="mr-2" size={16} weight="fill" />
                ดู Github
              </button>
            </Link>
          </div>
        </div>
      </main>
    );

  return (
    <>
      <main className="flex flex-row w-dvw h-dvh bg-zinc-950 fixed">
        <Sidebar />
        <div
          className="relative flex-1 min-w-0 m-2 ml-0 overflow-y-auto overflow-x-hidden flex flex-col p-4"
          id="main-content"
        >
          <div className="p-1.5 items-center gap-3 bg-primary/15 -mx-2 -mt-3 mb-3 rounded-md flex">
            <HandWavingIcon className="ml-2 shrink-0" size={20} weight="fill" />
            <p className="text-sm">
              สวัสดี! เรากำลังเปิดรับนักพัฒนาอิสระ (Next.js / TypeScript) มาร่วมสร้าง
              ChouxCream Celebration ไปด้วยกัน
            </p>
            <Link
              className="ml-auto shrink-0"
              href="https://github.com/ponlponl123/chouxcream-celebration-nextjs/blob/main/CONTRIBUTING.md"
              rel="noopener noreferrer"
              target="_blank"
            >
              <button className="py-2 px-3 active:scale-95 text-xs bg-primary text-primary-foreground rounded-sm">
                อ่านเพิ่มติม
              </button>
            </Link>
          </div>
          {children}
        </div>
      </main>
    </>
  );
}

export default function DebuggerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <React.Suspense fallback={null}>
      <DebuggerLayoutContent>{children}</DebuggerLayoutContent>
    </React.Suspense>
  );
}
