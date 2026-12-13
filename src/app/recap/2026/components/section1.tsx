"use client";
import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

import MorphSlider from "@/components/MorphSlider";

const items = [
  {
    image:
      "https://images.unsplash.com/photo-1782977389500-dd7adad33ebe?q=80&w=1600&auto=format&fit=crop",
    caption: "One",
    title: "Title One",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Recusandae, pariatur officia a tempora nisi fugiat suscipit necessitatibus?",
  },
  {
    image:
      "https://images.unsplash.com/photo-1781499455083-6ccc3beb20cd?q=80&w=1600&auto=format&fit=crop",
    caption: "Two",
    title: "Title Two",
    description:
      "Aliquam, iure qui dolorem alias perspiciatis excepturi cum reiciendis tempora corporis ex fugit.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1776394254711-4a0d7345269a?q=80&w=1600&auto=format&fit=crop",
    caption: "Three",
    title: "Title Three",
    description:
      "Consectetur adipisicing elit. Voluptatem, quibusdam! Quisquam, voluptatibus, quod, quos, quia.",
  },
];

export function Section1() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], [212, -212]);
  const descY = useTransform(scrollYProgress, [0, 1], [256, -256]);

  const current = items[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="w-dvw h-dvh mt-[61vh] mb-[16vh] flex p-6 items-center justify-center gap-6"
    >
      <div className="w-full h-full min-w-0 flex-3 bg-muted rounded-xl">
        <MorphSlider
          items={items}
          transition="melt"
          intensity={1.2}
          aberration={1}
          drift={0.7}
          autoplay={true}
          overlayColor="#05060a"
          duration={1.1}
          ease="power2.inOut"
          scale={2.4}
          autoplayDelay={6}
          loop
          radius={16}
          showCaptions={false}
          showControls={false}
          showIndicators={false}
          onSlideChange={setActiveIndex}
        />
      </div>
      <div className="min-w-0 flex-2 flex flex-col gap-6">
        <motion.div style={{ y: titleY }}>
          <AnimatePresence mode="wait">
            <motion.h1
              key={`title-${activeIndex}`}
              initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl"
            >
              {current.title}
            </motion.h1>
          </AnimatePresence>
        </motion.div>
        <motion.div style={{ y: descY }}>
          <AnimatePresence mode="wait">
            <motion.span
              key={`desc-${activeIndex}`}
              initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-lg block"
            >
              {current.description}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
