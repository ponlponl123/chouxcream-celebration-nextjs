"use client";

import DriftWall from "@/components/DriftWall";
import HalftoneReveal from "@/components/HalftoneReveal";

export function Section7() {
  return (
    <section
      className={`w-dvw h-dvh flex p-16 items-center justify-center gap-6 relative`}
    >
      <div className="min-w-0 flex-1 flex flex-col gap-6">
        <h1 className="text-8xl max-w-2xl w-full ml-auto">シュークリーム</h1>
        <span className="text-lg max-w-2xl w-full ml-auto block">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolores
          ipsum totam necessitatibus eius, qui blanditiis dolorum aliquam rerum
          harum aliquid, eum placeat ea exercitationem iusto culpa quasi dolore
          nulla. Dignissimos.
        </span>
      </div>
      <div className="w-full h-full min-w-0 flex-1 bg-muted rounded-xl relative">
        <HalftoneReveal
          src="https://static.ponlponl123.com/images/private/chouxcreamii/webp/46d2fa66-ff03-44ca-8f47-8fb1f05643082.webp"
          mode="mono"
          shape="dot"
          cellSize={3.6}
          angle={45}
          inkColor="#f4f1ea"
          paperColor="transparent"
          revealRadius={96}
          dotScale={0.32}
          contrast={1}
          brightness={0}
          invert={false}
          roughness={0.6}
          misregistration={0.4}
          fit="contain"
          accentColor="#eab308"
          softness={1}
          linger={1.6}
          reverse={false}
          wander={false}
          clickBurst
          intro
        />
      </div>
    </section>
  );
}
