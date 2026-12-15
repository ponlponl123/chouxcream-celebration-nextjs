"use client";

import HalftoneReveal from "@/components/HalftoneReveal";

export function Section7() {
  return (
    <section
      className={`w-dvw h-dvh flex p-16 items-center justify-center gap-6 relative`}
    >
      <div className="min-w-0 flex-1 flex flex-col gap-6">
        <h1 className="text-8xl max-w-2xl w-full ml-auto">シュークリーム</h1>
        <span className="text-lg max-w-2xl w-full ml-auto block">
          ครบอีกหนึ่งปีที่มีครบทุกรสชาติ ทั้งความวุ่นวายในห้องเล็กๆ เสียงหัวเราะจากเกมสุดปั่น
          และมื้ออร่อยยามดึกที่เราอยู่เป็นเพื่อนกันมาตลอด ก่อนจะก้าวเข้าสู่ปีที่ 4 และฉลองครบรอบ 3
          ปีไปด้วยกัน ยังมีจดหมายสั้นๆ ด้วยนะ
        </span>
      </div>
      <div className="w-full h-full min-w-0 flex-1 bg-muted rounded-xl relative">
        <HalftoneReveal
          clickBurst
          intro
          accentColor="#eab308"
          angle={45}
          brightness={0}
          cellSize={3.6}
          contrast={1}
          dotScale={0.32}
          fit="contain"
          inkColor="#f4f1ea"
          invert={false}
          linger={1.6}
          misregistration={0.4}
          mode="mono"
          paperColor="transparent"
          revealRadius={256}
          reverse={false}
          roughness={0.6}
          shape="dot"
          softness={1}
          src="https://static.ponlponl123.com/images/private/chouxcreamii/webp/46d2fa66-ff03-44ca-8f47-8fb1f05643082.webp"
          wander={false}
        />
      </div>
    </section>
  );
}
