"use client";

import { PieChart } from "@/components/ui/pie-chart";
import { RadarChart } from "@/components/ui/radar-chart";
import { type ChartSeries } from "@/lib/cojeev/chart-geometry";

const radarSeries: ChartSeries[] = [
  { key: "lscore", label: "2025", color: "blue" },
  { key: "cscore", label: "2026", color: "pink" },
];

export const pieData = [
  { label: "เกม", value: 65, color: "pink" as const },
  { label: "สยองขวัญ", value: 5, color: "red" as const },
  { label: "พูดคุย", value: 20, color: "blue" as const },
  { label: "ทำอาหาร", value: 29, color: "yellow" as const },
  { label: "เพลง / คัฟเวอร์", value: 8, color: "olive" as const },
  { label: "ชีวิตในญี่ปุ่น", value: 17, color: "teal" as const },
  { label: "เมมเบอร์", value: 24, color: "purple" as const },
  { label: "คลิปและอื่นๆ", value: 10, color: "ink" as const },
];

export const radarData = [
  {
    label: "เกม",
    lscore: 25,
    cscore: 66,
  },
  {
    label: "พูดคุย",
    lscore: 100,
    cscore: 47,
  },
  {
    label: "สยองขวัญ",
    lscore: 13,
    cscore: 5,
  },
  {
    label: "ทำอาหาร",
    lscore: 25,
    cscore: 29,
  },
  {
    label: "เพลง",
    lscore: 5,
    cscore: 8,
  },
  {
    label: "เมมเบอร์",
    lscore: 20,
    cscore: 24,
  },
];

export function Section5() {
  return (
    <section
      className={`w-dvw h-[112dvh] flex flex-col p-32 items-center justify-center gap-6`}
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
