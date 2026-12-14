"use client";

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
          จากจุดเริ่มต้น 3.23K+ Subscribers และ 551+ วิดีโอในปี 2025 ค่อยๆ เติบโตมาถึง
          4,920 Subscribers
        </span>
      </div>
      <div className="w-full h-full min-w-0 flex-3 bg-muted rounded-xl" />
    </section>
  );
}
