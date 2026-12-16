"use client";
import {
  AirplaneLandingIcon,
  ArrowClockwiseIcon,
  CaretLeftIcon,
  EnvelopeSimpleOpenIcon,
  HandHeartIcon,
  HeartIcon,
  HouseIcon,
  ListIcon,
} from "@phosphor-icons/react/dist/ssr";
import { UserIcon } from "@phosphor-icons/react/dist/ssr/User";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import React from "react";
import { twMerge } from "tailwind-merge";

export function SidebarActiveButton({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const targetPath = href.split(/[?#]/)[0] || "/";
  const isActive = pathname === targetPath;

  return (
    <Link className="contents" href={href}>
      <button
        className={twMerge(
          "text-primary/50 font-cojeev-text! rounded-xl px-3 py-2 text-xs flex items-center justify-start w-full gap-2 apply-default-transition",
          "hover:bg-primary/10 hover:text-primary",
          "active:bg-primary/10 active:scale-95 active:duration-75!",
          isActive && "bg-primary/15 text-primary",
          className,
        )}
        data-active={isActive}
      >
        {children}
      </button>
    </Link>
  );
}

function Sidebar() {
  const [visible, setVisible] = React.useState(false);
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref");
  const refQuery = ref ? `?ref=${ref}` : "";

  return (
    <>
      <button
        className={twMerge(
          "fixed top-1 right-2 z-50 p-2 apply-default-transition flex items-center justify-center hover:bg-foreground/5 rounded-xl active:scale-95 active:duration-75! md:hidden",
          visible && "bg-amber-400/60 hover:bg-amber-400/60",
        )}
        onClick={() => setVisible(!visible)}
      >
        <ListIcon size={16} weight="bold" />
      </button>
      <div
        className={twMerge(
          "border-r-1 w-56 flex flex-col items-center overflow-y-auto gap-1 px-1.5 py-3 sticky z-50 max-md:backdrop-blur-3xl",
          "max-md:hidden max-md:fixed",
          visible && "max-md:flex h-dvh",
        )}
      >
        <Link
          href={"/debug/workspace" + refQuery}
          className="w-full no-underline hover:text-foreground"
        >
          <button className="flex items-center gap-1 my-0 p-2 -m-0.5 rounded-xl hover:bg-primary/10 transition-all active:scale-95">
            <img
              alt="dev portal logo"
              className="size-6 grayscale"
              src="/favicon.ico"
            />
            <h1 className="text-base font-cojeev-display! tracking-normal!">
              Choux Developers
            </h1>
          </button>
        </Link>
        <span className="mt-4 px-2.5 w-full text-xs text-foreground/40 font-light font-cojeev-text! uppercase">
          Dev Workspace
        </span>
        <SidebarActiveButton
          className="w-full"
          href={"/debug/workspace" + refQuery}
        >
          <HouseIcon size={18} weight="fill" />
          Assignments
        </SidebarActiveButton>
        <SidebarActiveButton
          className="w-full"
          href={"/debug/contributors" + refQuery}
        >
          <HandHeartIcon size={18} weight="fill" />
          Contributors
        </SidebarActiveButton>
        <span className="mt-4 px-2.5 w-full text-xs text-foreground/40 font-light font-cojeev-text! uppercase">
          Components
        </span>
        <div
          className={twMerge(
            "flex flex-col gap-1 w-full",
            process.env.NODE_ENV !== "development" &&
              "pointer-events-none p-1 relative",
          )}
        >
          {process.env.NODE_ENV !== "development" && (
            <div className="absolute w-full h-full flex items-center justify-center p-2 rounded-lg backdrop-blur-3xl bg-background/60 max-md:bg-background/90 z-10">
              <span className="text-foreground/40 text-xs text-center">
                This debug components not available production
              </span>
            </div>
          )}
          <SidebarActiveButton
            className="w-full"
            href={"/debug/flying-heart" + refQuery}
          >
            <HeartIcon size={18} weight="fill" />
            Flying Heart
          </SidebarActiveButton>
          <SidebarActiveButton
            className="w-full"
            href={"/debug/2026-intro" + refQuery}
          >
            <AirplaneLandingIcon size={18} weight="fill" />
            2026 Intro
          </SidebarActiveButton>
          <SidebarActiveButton
            className="w-full"
            href={"/debug/2026-mail" + refQuery}
          >
            <EnvelopeSimpleOpenIcon size={18} weight="fill" />
            2026 Mail
          </SidebarActiveButton>
        </div>
        <div className="mt-auto" />
        <SidebarActiveButton className="w-full" href={"/"}>
          <CaretLeftIcon size={18} weight="bold" />
          Exit Developers
        </SidebarActiveButton>
        <div className="hover:bg-primary/10 transition-all rounded-xl p-1 w-full flex items-center gap-2 *:font-cojeev-display!">
          <div className="bg-muted size-8 rounded-full items-center justify-center flex">
            <UserIcon />
          </div>
          <span className="text-xs">Anonymous</span>
          <span className="bg-linear-60 from-indigo-600/10 to-blue-600/10 text-muted-foreground px-1.5 py-1 ml-auto rounded-lg text-xs">
            DEV
          </span>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
