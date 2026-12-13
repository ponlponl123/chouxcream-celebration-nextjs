"use client";

export function Section2() {
  return (
    <>
      {
        [{title: ""}, {title: ""}, {title: ""}].map((c, i) => (
          <section
            key={i}
            className={`w-dvw h-dvh flex p-6 items-center justify-center gap-6`}
            style={{
              marginTop: `${31 - i}vh`,
              marginBottom: `${31 - i}vh`,
            }}
          >
            <div className="min-w-0 flex-2 flex flex-col gap-6">
              <h1
                className="text-6xl"
              >
                title
              </h1>
              <span
                className="text-lg block"
              >
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dolores ipsum totam necessitatibus eius, qui blanditiis dolorum aliquam rerum harum aliquid, eum placeat ea exercitationem iusto culpa quasi dolore nulla. Dignissimos.
              </span>
            </div>
            <div className="w-full h-full min-w-0 flex-3 bg-muted rounded-xl">
            </div>
          </section>
      ))}
    </>
  );
}
