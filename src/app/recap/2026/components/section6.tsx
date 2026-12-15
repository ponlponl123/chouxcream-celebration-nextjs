"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Tabs,
  TabsList,
  TabsContent,
  TabsContents,
  TabsHighlight,
  TabsHighlightItem,
  TabsTrigger,
} from "@animate-ui/react/primitives/tabs";
import { Link } from "@heroui/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";

import DriftWall from "@/components/DriftWall";
import { THUMB_BASE } from "@/config/media";
import { siteConfig } from "@/config/site";
import { animateParallaxY, animateTextParallax } from "@/lib/gsap-parallax";

gsap.registerPlugin(ScrollTrigger);

export const top2026Highlights = {
  shorts: [
    {
      rank: 1,
      id: "hsJ2-7GdMDA",
      title: "สมัครเมมมีมี่อิ่มใจ เดือนพ.ค. รับไฟล์รูปชูชุดเมดพร้อมลายเซนต์ไปเบย",
      metric: "40,576 วิว",
      image: `${THUMB_BASE}/20260527-hsJ2-7GdMDA-short-40576.jpg`,
    },
    {
      rank: 2,
      id: "RWL0xMp6lSA",
      title: "การข้ามถนน ญี่ปุ่น vs ไทย",
      metric: "33,389 วิว",
      image: `${THUMB_BASE}/20260812-RWL0xMp6lSA-short-33389.jpg`,
    },
    {
      rank: 3,
      id: "YwjqQqn1EvE",
      title: '"สีเขียว" #ภาษาญี่ปุ่น',
      metric: "30,446 วิว",
      image: `${THUMB_BASE}/20260524-YwjqQqn1EvE-short-30446.jpg`,
    },
    {
      rank: 4,
      id: "CBLuq-OA5wE",
      title: "แผ่นดินไหว ญี่ปุ่น VS ไทย",
      metric: "29,030 วิว",
      image: `${THUMB_BASE}/20260731-CBLuq-OA5wE-short-29030.jpg`,
    },
    {
      rank: 5,
      id: "4fM6N3mcTlE",
      title: "ลูกค้าชื่ออะไรนะคะ #kuukiyomi",
      metric: "8,726 วิว",
      image: `${THUMB_BASE}/20260125-4fM6N3mcTlE-short-8726.jpg`,
    },
  ],
  streamsAndVideos: [
    {
      rank: 1,
      id: "sJGtTP-IT5c",
      title: "เจ้าหญิงทรราช - Daughter Of Evil Thai ver.【ChouxCream】",
      metric: "1,865 วิว (Cover MV)",
      image: `${THUMB_BASE}/20260110-sJGtTP-IT5c-vid-1865.jpg`,
    },
    {
      rank: 2,
      id: "6Si7e7qmgmA",
      title: "ไก่ทอด กับ ผักชุบแป้งทอดด #EchoriaECR",
      metric: "1,598 วิว • 2.99 ชม.",
      image: `${THUMB_BASE}/20260911-6Si7e7qmgmA-live-1598.jpg`,
    },
    {
      rank: 3,
      id: "thM8EQ1vJ3o",
      title: "ชูชวนชิม กลับไทยมากิน KFC ไทยแลนด์ 🍗🇹🇭",
      metric: "1,571 วิว • 1.21 ชม.",
      image: `${THUMB_BASE}/20261008-thM8EQ1vJ3o-live-1571.jpg`,
    },
    {
      rank: 4,
      id: "BCy8eNiu314",
      title: "เปิดตลาด!!! ญี่ปุ่นมาแน้ววววววจ่ะ",
      metric: "1,490 วิว • 4.09 ชม.",
      image: `${THUMB_BASE}/20261009-BCy8eNiu314-live-1490.jpg`,
    },
    {
      rank: 5,
      id: "4F4-eB5_EAQ",
      title: "OSU! lazer Mania : เปิดห้องเล่นกับมีมี่ (เล่น3ทุ่ม-5ทุ่ม)",
      metric: "1,280 วิว • 2.31 ชม.",
      image: `${THUMB_BASE}/20260913-4F4-eB5_EAQ-live-1280.jpg`,
    },
  ],
  marathons: [
    {
      rank: 1,
      id: "WAiq_lyjlXw",
      title: "SLEEP STREAM นอนยันหว่าง (Member Only)",
      metric: "11.92 ชม.",
      image: `${THUMB_BASE}/20260129-WAiq_lyjlXw-live-0.jpg`,
    },
    {
      rank: 2,
      id: "XcRc9z7X92Y",
      title: "FreeTalk คุยไปจัดห้องไป",
      metric: "5.46 ชม. • 236 วิว",
      image: `${THUMB_BASE}/20260129-XcRc9z7X92Y-live-236.jpg`,
    },
    {
      rank: 3,
      id: "Kept2PXnBSo",
      title: "จิ้งโจร คุยไปทำความสะอาดห้องไป~ (Member Only)",
      metric: "5.39 ชม.",
      image: `${THUMB_BASE}/20260116-Kept2PXnBSo-live-0.jpg`,
    },
    {
      rank: 4,
      id: "2qFYsZNLYLw",
      title: "🥞 HBD Party 🥞 ทำแพนเค้กจิ๋ว สั่งออเดอร์ให้ชูทำแพนเค้กให้ชู",
      metric: "5.22 ชม. • 196 วิว",
      image: `${THUMB_BASE}/20260430-2qFYsZNLYLw-live-196.jpg`,
    },
    {
      rank: 5,
      id: "IDqHF5WZYI0",
      title: "สุกี้น้ำดำญี่ปุ่น หม่ำๆกัน (Member Only)",
      metric: "4.92 ชม.",
      image: `${THUMB_BASE}/20260827-IDqHF5WZYI0-live-0.jpg`,
    },
  ],
};

const items = [
  {
    image: `${THUMB_BASE}/20260110-sJGtTP-IT5c-vid-1865.jpg`,
    title: "เจ้าหญิงทรราช - Daughter Of Evil Thai ver.",
  },
  {
    image: `${THUMB_BASE}/20260911-6Si7e7qmgmA-live-1598.jpg`,
    title: "ไก่ทอด กับ ผักชุบแป้งทอดด",
  },
  {
    image: `${THUMB_BASE}/20261008-thM8EQ1vJ3o-live-1571.jpg`,
    title: "ชูชวนชิม กลับไทยมากิน KFC ไทยแลนด์",
  },
  {
    image: `${THUMB_BASE}/20261009-BCy8eNiu314-live-1490.jpg`,
    title: "เปิดตลาด!!! ญี่ปุ่นมาแน้ววววววจ่ะ",
  },
  {
    image: `${THUMB_BASE}/20260913-4F4-eB5_EAQ-live-1280.jpg`,
    title: "OSU! lazer Mania : เปิดห้องเล่นกับมีมี่",
  },
  {
    image: `${THUMB_BASE}/20261005-izOQCBmbf7U-live-1238.jpg`,
    title: "มานั่งพับกระดาษงับ",
  },
  {
    image: `${THUMB_BASE}/20260907-WqICVIGJZQQ-live-1106.jpg`,
    title: "จิ้งโจร เปิดกล้องหิว",
  },
  {
    image: `${THUMB_BASE}/20260909-qkSx1sJfkIo-live-995.jpg`,
    title: "ทำบูตะด้ง!!กันนนนน",
  },
  {
    image: `${THUMB_BASE}/20261207-ttaLqvDndLo-live-804.jpg`,
    title: "ทำเตี๋ยวน้ำตกเนื้อ สไตล์คนอยู่ญี่ปุ่น",
  },
  {
    image: `${THUMB_BASE}/20261011-dRP-gwEWWhs-live-774.jpg`,
    title: "ประมูลตุ๊กตามีมี่",
  },
  {
    image: `${THUMB_BASE}/20260915-5F4lof72G8Q-live-667.jpg`,
    title: "จิ้งโจร เปิดกล้องหิว สุกี้แห้ง",
  },
  {
    image: `${THUMB_BASE}/20261003-TgrdK9QQOGA-live-661.jpg`,
    title: "เมนูที่อยากกินที่ไทย",
  },
  {
    image: `${THUMB_BASE}/20261020-qLwHlOet0NE-live-562.jpg`,
    title: "ปูอบวุ้นเส้น!",
  },
  {
    image: `${THUMB_BASE}/20260918-ppZMnD3_JrA-live-557.jpg`,
    title: "เขียนชื่อตามรีเควส เป็นภาษาญี่ปุ่น!",
  },
  {
    image: `${THUMB_BASE}/20261213-WmQhqWGokN8-live-541.jpg`,
    title: "FreeTalk คุยไปจัดห้องไป",
  },
  {
    image: `${THUMB_BASE}/20261023-11oYcruK18I-live-539.jpg`,
    title: "หมาล่าเส้นมันหนึบ+ซุปนมถั่วเหลือง",
  },
  {
    image: `${THUMB_BASE}/20260427-AyzDpn7Wa98-live-404.jpg`,
    title: "OSU Mania : เปิดห้องเล่นกับมีมี่",
  },
  {
    image: `${THUMB_BASE}/20261008-P1vJvZL9we4-live-400.jpg`,
    title: "ชูชวนชิม กลับไทยมากิน KFC ไทยแลนด์",
  },
  {
    image: `${THUMB_BASE}/20261208-uYwgkbNAdUc-live-390.jpg`,
    title: "เติมเสบียง! EP2 กลับไทยไปหม่ำอะไรมาบ้างเอ่ยยย",
  },
  {
    image: `${THUMB_BASE}/20260226-QNG6gE7MnpY-live-385.jpg`,
    title: "Getting over it : เล่นชิลๆน่า",
  },
  {
    image: `${THUMB_BASE}/20260902-7QbVMKBQqiQ-live-373.jpg`,
    title: "บิดชิมครีม 07 : คาเฟ่หมูจิ๋ว / สวนน้ำ",
  },
  {
    image: `${THUMB_BASE}/20260819-NwfYA6qrfvw-live-373.jpg`,
    title: "จิ้งโจร เปิดกล้องหิว",
  },
  {
    image: `${THUMB_BASE}/20261025-bElTttoipjY-live-369.jpg`,
    title: "OSU! lazer Mania (เล่นถึงตี1งับ)",
  },
  {
    image: `${THUMB_BASE}/20261002-KTY4k3dd2yc-live-362.jpg`,
    title: "เมนูที่อยากกินที่ไทย",
  },
  {
    image: `${THUMB_BASE}/20261008-7xXd_FNV9Jc-live-359.jpg`,
    title: "ชูชวนชิม กลับไทยมากิน KFC ไทยแลนด์",
  },
  {
    image: `${THUMB_BASE}/20260602-CBxZHE6dCHE-live-348.jpg`,
    title: "เมี่ยงหมูสามชั้นทอด!",
  },
  {
    image: `${THUMB_BASE}/20260828--V-Q5u2xxTY-live-329.jpg`,
    title: "พิซซ่าอ้วนๆกับต้นขาอวบๆ",
  },
  {
    image: `${THUMB_BASE}/20260721-TLYxko5u528-live-328.jpg`,
    title: "เปิดกล้อง ทำแกงกะหรี่ญี่ปุ่น!",
  },
  {
    image: `${THUMB_BASE}/20260607-d044N5eGnew-live-324.jpg`,
    title: "กองโจร ไลฟ์อะไรดีนะะะะ",
  },
  { image: `${THUMB_BASE}/20260901-Jm8q3CCWr4A-live-320.jpg`, title: "หม่ำๆ" },
  {
    image: `${THUMB_BASE}/20260627-il7Ae-nULRc-live-318.jpg`,
    title: "OSU Mania : เปิดห้องเล่นกับมีมี่",
  },
  {
    image: `${THUMB_BASE}/20260725-l7DQVYJC7Y0-live-316.jpg`,
    title: "Hololive Dreams : พาส่องเกมฟรี!",
  },
  {
    image: `${THUMB_BASE}/20260901-6CRpdstwJZo-live-315.jpg`,
    title: "หม่ำๆ แบบแอบผู้คุม",
  },
  {
    image: `${THUMB_BASE}/20261029-hqrZu_yg2Ls-live-299.jpg`,
    title: "วาดก้อนผีโง่ โดย จูกีมนักปราบผี",
  },
  {
    image: `${THUMB_BASE}/20260804-Wm8qJWQVDW4-live-295.jpg`,
    title: "Hololive Dreams",
  },
  {
    image: `${THUMB_BASE}/20260707-ZflrQjvKEvA-live-284.jpg`,
    title: "Tanabata Event : แปะคำอวยพร ตกแต่งต้นไผ่",
  },
  {
    image: `${THUMB_BASE}/20260528-_WuHxKes44A-live-280.jpg`,
    title: "สาวเมด พร้อมลุยยย!!",
  },
  {
    image: `${THUMB_BASE}/20260704-RyI9lLh3oNA-live-279.jpg`,
    title: "ลองข้อสอบ O-NET ป.6",
  },
  {
    image: `${THUMB_BASE}/20261003-NRRO2ckjBJA-live-278.jpg`,
    title: "เมนูที่อยากกินที่ไทย",
  },
  {
    image: `${THUMB_BASE}/20260228-jixVEz4gKjo-live-278.jpg`,
    title: "ชูครีมน่ะไม่ได้เขียงซะหน่อยนะ!!",
  },
  {
    image: `${THUMB_BASE}/20260808-St0eOIV8-8s-live-276.jpg`,
    title: "OSU Mania (เล่น2-4ทุ่ม)",
  },
  {
    image: `${THUMB_BASE}/20260822-l49RiJQ8qns-live-269.jpg`,
    title: "OSU! lazer Mania (เล่น4ทุ่ม-เที่ยงคืน)",
  },
  {
    image: `${THUMB_BASE}/20260809-2tnUq5jEnAs-live-269.jpg`,
    title: "ทำตำปลาร้ากุ้งสดเองครั้งแรกที่ญี่ปุ่น!!",
  },
  {
    image: `${THUMB_BASE}/20261206-Cz7rdooPWoE-live-268.jpg`,
    title: "In a Bit of Tales : 7 เรื่องราวสยองขวัญ",
  },
];

export function Section6() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;

      if (!section) return;

      animateTextParallax(section, ".section6-title", ".section6-desc", {
        titleY: 164,
        descY: 120,
      });
      animateParallaxY(section, ".section6-content", 512);

      ScrollTrigger.refresh();
    },
    { scope: sectionRef, revertOnUpdate: true },
  );

  return (
    <section
      ref={sectionRef}
      className="w-dvw h-dvh mt-[3dvh] flex p-16 items-center justify-center gap-6 relative"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <DriftWall
          blur={2}
          columns={11}
          depth={120}
          dim={0.55}
          direction="up"
          fade={0}
          gap={18}
          grayscale={false}
          items={items.slice(0, 18)}
          lift={64}
          overlayColor="#060010"
          parallax={0}
          pauseOnHover={false}
          perspective={1200}
          radius={14}
          roll={0}
          speed={42}
          tileHeight={132}
          tileWidth={212}
          tilt={16}
          turn={-14}
          variance={0.45}
          className="opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_78%_82%_at_50%_46%,transparent_35%,var(--background)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-background via-transparent to-background"
        />
      </div>
      <div className="section6-content w-full h-full min-w-0 flex-3 p-12 rounded-xl">
        <Tabs defaultValue="shorts">
          <TabsHighlight className="absolute inset-0 rounded-3xl bg-primary">
            <TabsList className="flex rounded-3xl bg-muted/30">
              <TabsHighlightItem className="flex-1" value="shorts">
                <TabsTrigger
                  className="w-full p-3 text-center data-active:text-primary-foreground"
                  value="shorts"
                >
                  คลิปสั้น (Shorts)
                </TabsTrigger>
              </TabsHighlightItem>
              <TabsHighlightItem className="flex-1" value="streamsAndVideos">
                <TabsTrigger
                  className="w-full p-3 text-center data-active:text-primary-foreground"
                  value="streamsAndVideos"
                >
                  ไลฟ์ &amp; วิดีโอ
                </TabsTrigger>
              </TabsHighlightItem>
              <TabsHighlightItem className="flex-1" value="marathons">
                <TabsTrigger
                  className="w-full p-3 text-center data-active:text-primary-foreground"
                  value="marathons"
                >
                  ไลฟ์มาราธอน
                </TabsTrigger>
              </TabsHighlightItem>
            </TabsList>
          </TabsHighlight>
          <TabsContents className="mt-6">
            {(["shorts", "streamsAndVideos", "marathons"] as const).map(
              (tab) => {
                const list = top2026Highlights[tab];
                const parseMetric = (m: string) =>
                  Number(m.replace(/,/g, "").match(/[\d.]+/)?.[0] ?? 0);
                const maxVal = Math.max(
                  1,
                  ...list.map((item) => parseMetric(item.metric)),
                );

                return (
                  <TabsContent
                    key={tab}
                    className="gap-3 p-3 flex flex-col"
                    value={tab}
                  >
                    {list.map((c, i) => {
                      const ratio = Math.max(
                        4,
                        Math.min(100, (parseMetric(c.metric) / maxVal) * 100),
                      );

                      return (
                        <div key={c.id} className="w-full h-32 flex">
                          <img
                            alt={`${c.title} ${i + 1}`}
                            className={`h-full rounded-md object-cover ${
                              tab === "shorts"
                                ? "aspect-[9/16]"
                                : "aspect-video"
                            }`}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            src={c.image}
                          />
                          <div className="flex flex-col flex-1 min-w-0 p-3 gap-3">
                            <div className="flex w-full">
                              <h3 className="text-xl truncate flex-1 min-w-0">
                                {c.title}
                              </h3>
                              <span className="ml-auto text-3xl">
                                #{c.rank}
                              </span>
                            </div>
                            <div className="flex w-full text-muted-foreground">
                              <span className="text-base truncate flex-1 min-w-0">
                                {c.metric}
                              </span>
                              <Link
                                className="ml-auto"
                                href={`https://youtu.be/${c.id}?ref=${siteConfig.links.celebration}?ref=shared-recap-${new Date().getFullYear()}`}
                                target="_blank"
                              >
                                <ArrowUpRightIcon
                                  className="mr-2"
                                  size={16}
                                  weight="bold"
                                />{" "}
                                ไปยังวิดีโอ
                              </Link>
                            </div>
                            <div className="w-full flex gap-1 h-2 rounded-full">
                              <div
                                className="bg-primary h-full rounded-full"
                                style={{ width: `${ratio}%` }}
                              />
                              <div className="min-w-0 flex-1 bg-muted h-full rounded-full" />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </TabsContent>
                );
              },
            )}
          </TabsContents>
        </Tabs>
      </div>
      <div className="min-w-0 flex-2 flex flex-col gap-6">
        <h1 className="section6-title text-6xl will-change-transform">
          ไฮไลท์ยอดนิยมประจำปี 2026 ตามจำนวนการดู
        </h1>
        <span className="section6-desc text-lg block will-change-transform">
          ปี 2026 มียอดรับชมรวมพุ่งทะลุ 240,936 วิว (เพิ่มขึ้นกว่า +246% จากปีก่อน) นำทัพโดยคลิป
          Shorts ไวรัลอย่างชุดเมดและเรื่องเล่าญี่ปุ่น–ไทยที่กวาดยอดวิวหลักหมื่น
          เคียงข้างไลฟ์ทำอาหาร เล่นเกมกับมีมี่
          และสตรีมมาราธอนที่นั่งคุยกันยาวข้ามคืนจนกลายเป็นความทรงจำที่ทุกคนแวะกลับมาดูซ้ำบ่อยที่สุด
        </span>
      </div>
    </section>
  );
}
