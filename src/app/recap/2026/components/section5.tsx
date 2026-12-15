"use client";

import { PieChart } from "@/components/ui/pie-chart";
import { RadarChart } from "@/components/ui/radar-chart";
import { type ChartSeries } from "@/lib/cojeev/chart-geometry";

const radarSeries: ChartSeries[] = [
  { key: "lscore", label: "2025", color: "blue" },
  { key: "cscore", label: "2026", color: "pink" },
];

export const pieData = [
  { label: "เกม", value: 61, color: "pink" as const },
  { label: "สยองขวัญ", value: 4, color: "red" as const },
  { label: "พูดคุย", value: 18, color: "blue" as const },
  { label: "ทำอาหาร", value: 25, color: "yellow" as const },
  { label: "เพลง / คัฟเวอร์", value: 3, color: "olive" as const },
  { label: "ชีวิตในญี่ปุ่น", value: 10, color: "teal" as const },
  { label: "เมมเบอร์", value: 21, color: "purple" as const },
  { label: "คลิปสั้น (Shorts)", value: 36, color: "ink" as const },
];

export const radarData = [
  {
    label: "เกม",
    lscore: 20,
    cscore: 61,
  },
  {
    label: "พูดคุย",
    lscore: 14,
    cscore: 18,
  },
  {
    label: "สยองขวัญ",
    lscore: 10,
    cscore: 4,
  },
  {
    label: "ทำอาหาร",
    lscore: 20,
    cscore: 25,
  },
  {
    label: "เพลง",
    lscore: 3,
    cscore: 3,
  },
  {
    label: "เมมเบอร์",
    lscore: 19,
    cscore: 21,
  },
  {
    label: "Shorts",
    lscore: 27,
    cscore: 36,
  },
];

export function Section5() {
  return (
    <section
      className={`w-dvw h-[116dvh] flex flex-col p-32 items-center justify-center gap-6`}
    >
      <div className="min-w-0 flex flex-col gap-6">
        <h1 className="text-6xl text-center">เนื้อหาปี 2026</h1>
        <span className="text-lg block text-center max-w-5xl">
          ปี 2026 คือปีที่ตารางไลฟ์ของ ChouxCream หลากหลายแบบสุดขั้ว—ตั้งแต่สายทำอาหารชูชวนชิม
          เกมจังหวะและเกมสยองขวัญ ไปจนถึง FreeTalk จัดห้อง รีวิวหนัง *จิคาวะ เดอะมูฟวี่* แบบ
          4DX เพลงคัฟเวอร์ และไลฟ์เมมเบอร์ชิลๆ ที่เปิดห้องคุยกันยาวข้ามคืน
        </span>
      </div>
      <div className="w-full h-full min-w-0 max-w-7xl flex-3 grid grid-cols-1 md:grid-cols-2 gap-8">
        <PieChart caption="" data={pieData} variant="donut" />
        <RadarChart
          caption=""
          data={radarData}
          max={100}
          series={radarSeries}
          variant="polygon"
        />
      </div>
    </section>
  );
}
