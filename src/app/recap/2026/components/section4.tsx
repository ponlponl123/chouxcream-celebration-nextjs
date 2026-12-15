"use client";

import { AreaChart } from "@/components/ui/area-chart";
import { BarChart } from "@/components/ui/bar-chart";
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

export function Section4() {
  return (
    <section
      className={`w-dvw h-[112dvh] flex flex-col p-32 items-center justify-center gap-6`}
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
      </div>
    </section>
  );
}
