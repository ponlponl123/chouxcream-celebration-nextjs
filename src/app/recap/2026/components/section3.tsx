"use client";

export function Section3() {
  return (
    <div className="h-[500dvh]">
      <div className="sticky top-4 left-4 w-[calc(100dvw-2rem)] h-[calc(100dvh-2rem)] bg-muted rounded-xl">
        <div className="absolute inset-0 z-10 bg-linear-90 from-black/80 to-transparent" />
      </div>
      {[
        { title: "title1" },
        { title: "title2" },
        { title: "title3" },
        { title: "title4" },
      ].map((c, i) => (
        <section
          key={i}
          className={`absolute w-dvw h-dvh flex p-12 items-center justify-center gap-6`}
          style={{
            marginTop: `${100 * (i - 0.5)}vh`,
          }}
        >
          <div className="min-w-0 max-w-2xl mr-auto flex flex-col gap-6">
            <h1 className="text-6xl">{c.title}</h1>
            <span className="text-lg block">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolores
              ipsum totam necessitatibus eius, qui blanditiis dolorum aliquam
              rerum harum aliquid, eum placeat ea exercitationem iusto culpa
              quasi dolore nulla. Dignissimos.
            </span>
          </div>
        </section>
      ))}
    </div>
  );
}
