"use client";

import { Link } from "@heroui/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import {
  Tabs,
  TabsContent,
  TabsContents,
  TabsHighlight,
  TabsHighlightItem,
  TabsList,
  TabsTrigger,
} from "@animate-ui/react/primitives/tabs";

import { AreaChart } from "@/components/ui/area-chart";
import { BarChart } from "@/components/ui/bar-chart";
import { LineChart } from "@/components/ui/line-chart";
import {
  MONTHLY_TOP5_VIEWS_2026,
  MONTHS_2026,
} from "@/config/recap-2026-monthly-top5";
import { siteConfig } from "@/config/site";
import { ChartSeries } from "@/lib/cojeev/chart-geometry";
import { calcGrowthPercent } from "@/lib/utils";

const series: ChartSeries[] = [
  { key: "y2025", label: "2025", color: "blue" },
  { key: "y2026", label: "2026", color: "pink" },
];

const data = [
  {
    label: "วิดีโอ",
    y2025: 1,
    y2026: 3,
  },
  {
    label: "คลิปสั้น",
    y2025: 27,
    y2026: 36,
  },
  {
    label: "สตรีม",
    y2025: 159,
    y2026: 139,
  },
  {
    label: "ชั่วโมงสตรีม",
    y2025: 468,
    y2026: 399,
  },
];
const data2 = [{ label: "ผู้ติดตาม", y2025: 3230, y2026: 4930 }];
const data3 = [
  {
    label: "ยอดรับชม",
    y2025: 69578,
    y2026: 240936,
  },
];

const activitySeries: ChartSeries[] = [
  { key: "gaming", label: "เกม", color: "pink" },
  { key: "freetalk", label: "พูดคุย", color: "blue" },
  { key: "cooking", label: "ทำอาหาร", color: "yellow" },
  { key: "music", label: "เพลง", color: "olive" },
];

const activityData = [
  {
    label: "Jan",
    gaming: 5,
    freetalk: 9,
    cooking: 2,
    music: 3,
    streamHours: 58.8,
    totalUploads: 23,
  },
  {
    label: "Feb",
    gaming: 4,
    freetalk: 4,
    cooking: 2,
    music: 0,
    streamHours: 29.8,
    totalUploads: 11,
  },
  {
    label: "Mar",
    gaming: 5,
    freetalk: 4,
    cooking: 4,
    music: 0,
    streamHours: 36.9,
    totalUploads: 14,
  },
  {
    label: "Apr",
    gaming: 6,
    freetalk: 6,
    cooking: 2,
    music: 1,
    streamHours: 35.8,
    totalUploads: 17,
  },
  {
    label: "May",
    gaming: 6,
    freetalk: 1,
    cooking: 1,
    music: 0,
    streamHours: 29.0,
    totalUploads: 13,
  },
  {
    label: "Jun",
    gaming: 10,
    freetalk: 0,
    cooking: 0,
    music: 0,
    streamHours: 37.3,
    totalUploads: 14,
  },
  {
    label: "Jul",
    gaming: 11,
    freetalk: 5,
    cooking: 0,
    music: 2,
    streamHours: 36.2,
    totalUploads: 18,
  },
  {
    label: "Aug",
    gaming: 9,
    freetalk: 2,
    cooking: 3,
    music: 1,
    streamHours: 40.5,
    totalUploads: 18,
  },
  {
    label: "Sep",
    gaming: 2,
    freetalk: 2,
    cooking: 6,
    music: 1,
    streamHours: 24.6,
    totalUploads: 12,
  },
  {
    label: "Oct",
    gaming: 7,
    freetalk: 3,
    cooking: 6,
    music: 0,
    streamHours: 30.1,
    totalUploads: 18,
  },
  {
    label: "Nov",
    gaming: 4,
    freetalk: 8,
    cooking: 1,
    music: 0,
    streamHours: 24.7,
    totalUploads: 14,
  },
  {
    label: "Dec",
    gaming: 1,
    freetalk: 3,
    cooking: 2,
    music: 0,
    streamHours: 15.1,
    totalUploads: 6,
  },
];

const monthlyViewsSeries: ChartSeries[] = [
  { key: "views", label: "ยอดรับชมรวม", color: "pink" },
];

const monthlyViewsData = [
  { label: "Jan", views: 26414 },
  { label: "Feb", views: 4375 },
  { label: "Mar", views: 10879 },
  { label: "Apr", views: 10427 },
  { label: "May", views: 72323 },
  { label: "Jun", views: 3776 },
  { label: "Jul", views: 41096 },
  { label: "Aug", views: 39200 },
  { label: "Sep", views: 9751 },
  { label: "Oct", views: 12400 },
  { label: "Nov", views: 6808 },
  { label: "Dec", views: 3487 },
];

const categoryPopulationSeries: ChartSeries[] = [
  { key: "shorts", label: "คลิปสั้น (Shorts)", color: "ink" },
  { key: "gaming", label: "เกม", color: "pink" },
  { key: "cooking", label: "ทำอาหาร", color: "yellow" },
  { key: "member", label: "เมมเบอร์", color: "purple" },
  { key: "freetalk", label: "พูดคุย", color: "blue" },
  { key: "jp_life", label: "ชีวิตในญี่ปุ่น", color: "teal" },
  { key: "music", label: "เพลง", color: "olive" },
  { key: "horror", label: "สยองขวัญ", color: "red" },
];

const categoryPopulationData = [
  {
    label: "Jan",
    shorts: 22784,
    gaming: 334,
    cooking: 151,
    member: 0,
    freetalk: 236,
    jp_life: 1044,
    music: 1865,
    horror: 0,
  },
  {
    label: "Feb",
    shorts: 2403,
    gaming: 790,
    cooking: 436,
    member: 0,
    freetalk: 204,
    jp_life: 355,
    music: 0,
    horror: 187,
  },
  {
    label: "Mar",
    shorts: 8890,
    gaming: 723,
    cooking: 805,
    member: 0,
    freetalk: 461,
    jp_life: 0,
    music: 0,
    horror: 0,
  },
  {
    label: "Apr",
    shorts: 8531,
    gaming: 1099,
    cooking: 0,
    member: 0,
    freetalk: 560,
    jp_life: 0,
    music: 237,
    horror: 0,
  },
  {
    label: "May",
    shorts: 71022,
    gaming: 841,
    cooking: 180,
    member: 280,
    freetalk: 0,
    jp_life: 0,
    music: 0,
    horror: 0,
  },
  {
    label: "Jun",
    shorts: 1442,
    gaming: 2334,
    cooking: 0,
    member: 0,
    freetalk: 0,
    jp_life: 0,
    music: 0,
    horror: 0,
  },
  {
    label: "Jul",
    shorts: 38331,
    gaming: 2139,
    cooking: 0,
    member: 0,
    freetalk: 284,
    jp_life: 174,
    music: 0,
    horror: 168,
  },
  {
    label: "Aug",
    shorts: 36243,
    gaming: 2131,
    cooking: 826,
    member: 0,
    freetalk: 0,
    jp_life: 0,
    music: 0,
    horror: 0,
  },
  {
    label: "Sep",
    shorts: 2336,
    gaming: 2386,
    cooking: 4268,
    member: 0,
    freetalk: 0,
    jp_life: 557,
    music: 204,
    horror: 0,
  },
  {
    label: "Oct",
    shorts: 3498,
    gaming: 5172,
    cooking: 3431,
    member: 0,
    freetalk: 299,
    jp_life: 0,
    music: 0,
    horror: 0,
  },
  {
    label: "Nov",
    shorts: 5131,
    gaming: 274,
    cooking: 237,
    member: 0,
    freetalk: 1009,
    jp_life: 0,
    music: 0,
    horror: 157,
  },
  {
    label: "Dec",
    shorts: 1263,
    gaming: 0,
    cooking: 1194,
    member: 0,
    freetalk: 762,
    jp_life: 0,
    music: 0,
    horror: 268,
  },
];

export function Section4() {
  return (
    <section
      className={`w-dvw h-[240dvh] flex flex-col p-32 items-center justify-center gap-6`}
    >
      <div className="min-w-0 w-full flex flex-col gap-6">
        <h1 className="text-6xl">
          เปรียบเทียบการเติบโต
          <br />
          ในปี 2025 กับปี 2026
        </h1>
        <span className="text-lg block">
          จาก 3,230 ผู้ติดตามในปี 2025 เติบโตสู่ 4,930 ผู้ติดตาม (+52.6%)
          พร้อมยอดรับชมรวมทะลุ 240,936 ครั้ง (+246.3%) กับ 139 ไลฟ์สตรีมรวมกว่า 398.7
          ชั่วโมงตลอดปี 2026
        </span>
      </div>
      <div className="w-full flex flex-wrap gap-2">
        {[...data2, ...data].map((item) => {
          const pct = calcGrowthPercent(item.y2025, item.y2026);
          const up = pct >= 0;

          return (
            <span
              key={item.label}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium ${
                up
                  ? "bg-emerald-500/15 text-emerald-400"
                  : "bg-rose-500/15 text-rose-400"
              }`}
            >
              <span className="text-foreground/80">{item.label}</span>
              <span>
                {up ? "+" : ""}
                {pct.toFixed(1)}%
              </span>
            </span>
          );
        })}
      </div>
      <div
        className="w-full h-full min-w-0 flex-3 flex gap-3 flex-col"
        data-chart-mode="grouped"
      >
        <div className="flex gap-3">
          <div className="flex-2 min-w-0" data-chart-mode="grouped">
            <BarChart
              caption=""
              className="min-h-0 flex-1"
              data={data}
              series={series}
              showTable={false}
            />
          </div>
          <div className="flex-1 min-w-0" data-chart-mode="grouped">
            <BarChart
              caption=""
              className="min-h-0 flex-1"
              data={data2}
              series={series}
              showTable={false}
            />
          </div>
          <div className="flex-1 min-w-0" data-chart-mode="grouped">
            <BarChart
              caption=""
              className="min-h-0 flex-1"
              data={data3}
              series={series}
              showTable={false}
            />
          </div>
        </div>
        <div>
          <AreaChart
            caption="จำนวนกิจกรรมแต่ละหมวดหมู่ในแต่ละเดือน (2026)"
            className="min-h-0 flex-1"
            data={activityData}
            series={activitySeries}
            showTable={false}
            variant="linear"
          />
        </div>
        <div className="flex gap-3">
          <div className="flex-1 min-w-0">
            <AreaChart
              caption="ยอดรับชมรวมในแต่ละเดือน (2026)"
              className="min-h-0 flex-1"
              data={monthlyViewsData}
              series={monthlyViewsSeries}
              showTable={false}
              variant="linear"
            />
          </div>
          <div className="flex-1 min-w-0">
            <LineChart
              caption="ยอดรับชมแยกตามหมวดหมู่รายเดือน (วิว / 2026)"
              className="min-h-0 flex-1"
              data={categoryPopulationData}
              series={categoryPopulationSeries}
              showTable={false}
              variant="smooth"
            />
          </div>
        </div>
        <div className="mt-4 w-full">
          <h3 className="text-xl font-medium mb-3">
            5 อันดับยอดรับชมสูงสุดในแต่ละเดือน (2026)
          </h3>
          <Tabs defaultValue="Jan">
            <TabsHighlight className="absolute inset-0 rounded-3xl bg-primary">
              <TabsList className="flex flex-wrap rounded-3xl bg-muted/30 p-1">
                {MONTHS_2026.map((month) => (
                  <TabsHighlightItem
                    key={month}
                    className="flex-1 min-w-14"
                    value={month}
                  >
                    <TabsTrigger
                      className="w-full py-2 px-3 text-sm text-center data-active:text-primary-foreground"
                      value={month}
                    >
                      {month}
                    </TabsTrigger>
                  </TabsHighlightItem>
                ))}
              </TabsList>
            </TabsHighlight>
            <TabsContents className="mt-4">
              {MONTHS_2026.map((month) => {
                const list = MONTHLY_TOP5_VIEWS_2026[month];
                const maxViews = Math.max(1, ...list.map((c) => c.views));

                return (
                  <TabsContent
                    key={month}
                    className="flex flex-col gap-3 p-2"
                    value={month}
                  >
                    {list.map((c) => {
                      const ratio = Math.max(
                        4,
                        Math.min(100, (c.views / maxViews) * 100),
                      );

                      return (
                        <div key={c.id} className="w-full h-24 flex">
                          <img
                            alt={`${c.title} #${c.rank}`}
                            className={`h-full rounded-md object-cover ${
                              c.type === "short"
                                ? "aspect-[9/16]"
                                : "aspect-video"
                            }`}
                            decoding="async"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            src={c.image}
                          />
                          <div className="flex flex-col flex-1 min-w-0 px-3 py-1.5 gap-2">
                            <div className="flex w-full items-center gap-2">
                              <h4 className="text-base truncate flex-1 min-w-0">
                                {c.title}
                              </h4>
                              <span className="ml-auto text-2xl font-medium">
                                #{c.rank}
                              </span>
                            </div>
                            <div className="flex w-full text-sm text-muted-foreground">
                              <span className="truncate flex-1 min-w-0">
                                {c.views.toLocaleString("en-US")} วิว
                              </span>
                              <Link
                                className="ml-auto"
                                href={`https://youtu.be/${c.id}?ref=${siteConfig.links.celebration}?ref=shared-recap-2026`}
                                target="_blank"
                              >
                                <ArrowUpRightIcon
                                  className="mr-1.5"
                                  size={14}
                                  weight="bold"
                                />
                                ไปยังวิดีโอ
                              </Link>
                            </div>
                            <div className="w-full flex gap-1 h-1.5 rounded-full">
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
              })}
            </TabsContents>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
