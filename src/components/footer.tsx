"use client";
import React from "react";
import { Link } from "@heroui/link";
import {
  DiscordLogoIcon,
  FacebookLogoIcon,
  TiktokLogoIcon,
  XLogoIcon,
  YoutubeLogoIcon,
} from "@phosphor-icons/react/dist/ssr";
import { usePathname } from "next/navigation";
import { twMerge } from "tailwind-merge";

import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

import { Dock, DockIcon } from "@/components/ui/dock";
import {
  debugDate,
  getBangkokYear,
  getNextCelebrationDate,
} from "@/config/date";
import { dateBuilder } from "@/lib/utils";

export const RecapSelector = () => {
  const pathname = usePathname();
  const isRecapPage = pathname.startsWith("/recap/");
  const currentYear = getBangkokYear();
  const envTime = process.env.NEXT_PUBLIC_COUNTDOWN_TIME;
  const activeTarget = envTime
    ? new Date(envTime).getTime()
    : process.env.NODE_ENV === "development" &&
        process.env.NEXT_PUBLIC_DEBUG_DATE === "true"
      ? dateBuilder(currentYear, debugDate).getTime()
      : getNextCelebrationDate().getTime();
  const latestRecapYear =
    Date.now() >= activeTarget
      ? currentYear + 1
      : Math.max(currentYear, getBangkokYear(activeTarget));
  const RecapYear = isRecapPage
    ? pathname.split("/recap/")[1]
    : pathname === "/"
      ? String(currentYear)
      : null;
  const totalRecapCount = Math.max(1, latestRecapYear - 2025 + 1);

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {Array.from({ length: totalRecapCount }, (_, index) => (
        <Link
          key={index}
          className={twMerge(
            "bg-amber-400/10 text-amber-400 px-1 py-0.5 rounded-sm text-sm",
            RecapYear === String(2025 + index) &&
              "bg-amber-400 text-white pointer-events-none",
          )}
          href={2025 + index === currentYear ? "/" : `/recap/${2025 + index}`}
        >
          <span>{2025 + index}</span>
        </Link>
      ))}
    </div>
  );
};

function Footer() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    });

    return () => {
      window.removeEventListener("scroll", () => {});
    };
  }, []);

  return (
    <>
      <div
        className={twMerge(
          "xl:hidden w-full flex items-center justify-center mt-8",
          visible ? "opacity-100" : "opacity-0 pointer-events-none",
          "transition-opacity duration-500",
        )}
      >
        <RecapSelector />
      </div>
      <footer
        className={twMerge(
          "w-full flex max-md:flex-col md:items-center md:justify-between p-8 gap-8",
          visible ? "opacity-100" : "opacity-0 pointer-events-none",
          "transition-opacity duration-500",
        )}
      >
        <div className="flex-1 min-w-0 flex max-md:flex-col md:items-center gap-6">
          <Link
            isExternal
            className="flex items-center gap-1 text-current text-lg"
            href="https://ponl.link/chouxcream-youtube?ref=choux-footer"
            title="ChouxCreamii YouTube channel"
          >
            <img
              alt="ChouxCreamii Logo"
              height="24"
              src="/favicon.ico"
              width="24"
            />
            <span>ChouxCreamii</span>
          </Link>
          <Link
            isExternal
            className="flex items-center gap-1 text-current/60 text-xs opacity-40"
            href="https://ponl.link/?ref=choux-footer"
            title="ponlponl123.com homepage"
          >
            <span className="text-default-400">Made with 💛 by</span>
            <p className="text-default-400">Ponlponl123</p>
          </Link>
        </div>
        <div className="flex-1 min-w-0 flex flex-wrap items-center justify-center gap-4 max-xl:hidden">
          <RecapSelector />
        </div>
        <div className="lg:flex-1 min-w-0 flex items-center md:justify-end gap-6">
          <Dock className="m-0 border-0 p-0" direction="middle">
            {[
              {
                href: "https://ponl.link/chouxcream-disgd?ref=choux-footer",
                title: "ChouxCreamii Discord server",
                icon: <DiscordLogoIcon size={24} weight="fill" />,
              },
              {
                href: "https://ponl.link/chouxcream-twitter?ref=choux-footer",
                title: "ChouxCreamii Twitter",
                icon: <XLogoIcon size={24} weight="regular" />,
              },
              {
                href: "https://ponl.link/chouxcream-tiktok?ref=choux-footer",
                title: "ChouxCreamii TikTok",
                icon: <TiktokLogoIcon size={24} weight="fill" />,
              },
              {
                href: "https://ponl.link/chouxcream-facebook?ref=choux-footer",
                title: "ChouxCreamii Facebook",
                icon: <FacebookLogoIcon size={24} weight="fill" />,
              },
              {
                href: "https://ponl.link/chouxcream-youtube?ref=choux-footer",
                title: "ChouxCreamii YouTube channel",
                icon: <YoutubeLogoIcon size={24} weight="fill" />,
              },
            ].map((item, index) => (
              <DockIcon key={index}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      isExternal
                      aria-label={item.title}
                      className="flex items-center gap-1 text-current text-lg"
                      href={item.href}
                      title="ChouxCreamii Discord server"
                    >
                      {item.icon}
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent className="rounded-sm">
                    <p>{item.title}</p>
                  </TooltipContent>
                </Tooltip>
              </DockIcon>
            ))}
          </Dock>
        </div>
      </footer>
    </>
  );
}

export default Footer;
