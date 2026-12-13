"use client";
import React, { useEffect, useRef } from "react";
import { TConductorInstance } from "react-canvas-confetti/dist/types/index";
import Fireworks from "react-canvas-confetti/dist/presets/fireworks";
import { AnimatePresence, motion } from "framer-motion";
import { GitMergeIcon, HeartIcon } from "@phosphor-icons/react/dist/ssr";
import gsap from "gsap";
import { Button } from "@heroui/button";

function Page() {
  const introVideoRef = useRef<HTMLVideoElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const controller = useRef<TConductorInstance | null>(null);
  const hasTransitionedRef = useRef(false);
  const [contentIsReady, setContentIsReady] = React.useState(false);
  const [hearts, setHearts] = React.useState<
    { id: number; x: number; color: string }[]
  >([]);
  const [selectedMemory, setSelectedMemory] = React.useState<{
    name: string;
    img: string;
  } | null>(null);

  const handleSendLove = () => {
    const id = Date.now();
    const x = Math.random() * 100 - 50;
    const colors = [
      "text-red-500",
      "text-pink-500",
      "text-purple-500",
      "text-yellow-500",
    ];
    const color = colors[Math.floor(Math.random() * colors.length)];

    setHearts((prev) => [...prev, { id, x, color }]);

    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    }, 2000);
  };

  const onInitHandler = ({ conductor }: { conductor: TConductorInstance }) => {
    controller.current = conductor;
    if (!controller.current) return;

    controller.current.run({ speed: 3, duration: 3000 });
  };

  useEffect(() => {
    const introVideo = introVideoRef.current;
    const video = videoRef.current;

    if (!introVideo || !video) return;
    let tl = gsap.timeline();

    tl.to("body", { overflow: "hidden", duration: 0 });
    introVideo.play().catch((error) => {
      console.error("Error playing intro video:", error);
    });

    const handleIntroEnded = () => {
      if (hasTransitionedRef.current) return;
      hasTransitionedRef.current = true;

      introVideo.classList.add("hidden");
      video.classList.remove("hidden");
      setTimeout(() => {
        tl.to("body", { overflowY: "auto", overflowX: "hidden", duration: 0 });
        setContentIsReady(true);
      }, 2400);
      video.play().catch((error) => {
        console.error("Error playing main video:", error);
      });
    };

    introVideo.addEventListener("ended", handleIntroEnded);

    return () => {
      introVideo.removeEventListener("ended", handleIntroEnded);
    };
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        <div
          key="video-container"
          className="absolute w-full h-screen z-0 pointer-events-none"
        >
          <video
            key="background-video-intro"
            ref={introVideoRef}
            muted
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover z-0"
          >
            <source
              src="https://static.ponlponl123.com/h.264/chouxproject/Comp%203.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
          <video
            key="background-video"
            ref={videoRef}
            loop
            muted
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover z-0 hidden"
          >
            <source
              src="https://static.ponlponl123.com/h.264/chouxproject/Comp%202.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
        {contentIsReady && (
          <motion.main
            key="main"
            animate={{ opacity: 1 }}
            className="flex flex-col gap-6 items-center justify-center min-h-screen h-full w-full z-10 bg-linear-to-t from-black to-transparent"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.64 }}
          >
            <Fireworks key="fireworks" onInit={onInitHandler} />
            <motion.h1
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-semibold"
              initial={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.64 }}
            >
              🎂 Happy birthday 🎉
            </motion.h1>
            <motion.h2
              animate={{ opacity: 1, y: 0 }}
              className="text-8xl text-center"
              initial={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.64, delay: 0.16 }}
            >
              シュークリーム
            </motion.h2>
            <motion.span
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.64, delay: 0.32 }}
            >
              2 Year&apos;s Anniversary
            </motion.span>
          </motion.main>
        )}
        {contentIsReady && (
          <>
            <section
              key="section-tanabata-event"
              className="h-max flex max-md:flex-col md:justify-center max-md:items-center w-full z-10 py-12 md:py-24 mt-12 px-4 gap-6 bg-black"
            >
              <div className="flex flex-col gap-6 max-w-lg w-full">
                <motion.h2
                  className="text-4xl font-bold mb-12 text-white drop-shadow-md"
                  initial={{ opacity: 0, y: 20 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  🎋 วันทานาบาตะ
                </motion.h2>
                <motion.p
                  className="text-white text-lg drop-shadow-sm"
                  initial={{ opacity: 0, y: 20 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  ในวันทานาบาตะปีนี้ シュークリーム ได้จัดกิจกรรมพิเศษ เชิญชวนก้อนมีมี่
                  ร่วมเขียนคำอธิษฐานและแขวนไว้บนต้นไผ่ (สมุด) เพื่อเป็นการขอพรในวันทานาบาตะ
                </motion.p>
                <motion.p
                  className="text-white text-lg drop-shadow-sm"
                  initial={{ opacity: 0, y: 20 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  คำอธิษฐานที่เหล่าก้อนมีมี่ ได้เขียนไว้นั้น ล้วนเต็มไปด้วยความปรารถนาดี ความสุข
                  และความหวังดีต่อตนเอง และ シュークリーム ทั้งสิ้น 💖
                </motion.p>
                <motion.span>7 กรกฎาคม 2025</motion.span>
              </div>
              <div className="mt-8 md:mt-12 w-full max-w-md flex justify-center">
                <img
                  alt="Tanabata Wishes"
                  className="w-full h-max object-cover rounded-sm shadow-lg"
                  src="/memory/1IMG_6915.jpg"
                />
              </div>
            </section>
            <section
              key="section-goods-event"
              className="h-max flex max-md:flex-col md:justify-center max-md:items-center w-full z-10 py-12 mb-12 md:py-24 px-4 gap-6 bg-black"
            >
              <div className="mt-8 md:mt-12 w-full max-w-md flex justify-center">
                <img
                  alt="Tanabata Wishes"
                  className="w-full h-max object-cover rounded-sm shadow-lg"
                  src="/memory/Choux_Goods_1.png"
                />
              </div>
              <div className="flex flex-col gap-6 max-w-lg w-full text-end">
                <motion.h2
                  className="text-4xl font-bold mb-12 text-white drop-shadow-md"
                  initial={{ opacity: 0, y: 20 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  ✨ ของที่ระลึกสุดพิเศษ
                </motion.h2>
                <motion.p
                  className="text-white text-lg drop-shadow-sm"
                  initial={{ opacity: 0, y: 20 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  ในโอกาสกลับมาไทย1 อาทิตย์ シュークリーム ได้จัดทำของที่ระลึกสุดพิเศษ
                  เพื่อเป็นการขอบคุณก้อนมีมี่ ชาวไทย ที่คอยสนับสนุนและติดตามมาโดยตลอด
                </motion.p>
                <ul>
                  <li>🥯สแตนดี้</li>
                  <li>🥯พวงกุญแจ</li>
                  <li>🌿ยาดมสมุนไพรแฮนเมด ซู้ดวันนี้ตื่นถึงอาทิตย์หน้า</li>
                  <li>🥯เซ็ตสติ๊กเกอร์ไดคัท</li>
                  <li>🥯ตั๋วฟิล์มสุดจ๊าบ พร้อมลายเซ็น</li>
                  <li>🥯โฟโต้การ์ด</li>
                </ul>
                <motion.span>23 สิงหาคม 2025</motion.span>
              </div>
            </section>
            <section
              key="section-something-special"
              className="min-h-screen h-full flex flex-col items-center w-full z-10 py-12 px-4 bg-black"
            >
              <motion.h2
                className="text-4xl font-bold mb-12 text-white drop-shadow-md"
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                🧩 เหตุการณ์ในปีนี้
              </motion.h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl w-full">
                {[
                  {
                    name: "ไลฟ์ทำงาน",
                    img: "/memory/2working.png",
                    rotate: -2,
                  },
                  {
                    name: "ย่างสเต๊กเนื้อจากคุมาโมโตะ",
                    img: "/memory/3steak.png",
                    rotate: 3,
                  },
                  {
                    name: "🌸ซากุระมัตสึริ",
                    img: "/memory/4sakura.png",
                    rotate: -4,
                  },
                  {
                    name: "ออกกำลัง ชึบชึบ",
                    img: "/memory/5ringfit.png",
                    rotate: 1,
                  },
                  {
                    name: "ประกาศสำคัญ",
                    img: "/memory/6important-announcement.png",
                    rotate: -3,
                  },
                  {
                    name: "กินผักประทังชีวิต 🥺",
                    img: "/memory/7veg4life.png",
                    rotate: 2,
                  },
                  {
                    name: "อยากเล่น Osu!",
                    img: "/memory/8project-sekai.png",
                    rotate: -1,
                  },
                  {
                    name: "นอน",
                    img: "/memory/9slep.png",
                    rotate: 4,
                  },
                  {
                    name: "กลับไทย 10 วัน",
                    img: "/memory/10backtoth.png",
                    rotate: -2,
                  },
                  {
                    name: "ได้เล่น Osu!",
                    img: "/memory/11playosu.png",
                    rotate: 3,
                  },
                  {
                    name: "🥚ไข่แตก!",
                    img: "/memory/12playingegg.png",
                    rotate: -3,
                  },
                  {
                    name: "หูแตก",
                    img: "/memory/13breakingears.png",
                    rotate: 1,
                  },
                  {
                    name: "วาดรูป",
                    img: "/memory/14drawing.png",
                    rotate: -4,
                  },
                  {
                    name: "แนะนำคนที่อยากอยู่ญี่ปุ่น",
                    img: "/memory/15travel-japan.png",
                    rotate: 2,
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileInView={{ opacity: 1, scale: 1 }}
                  >
                    <motion.div
                      key={index}
                      className="bg-white p-3 rounded-sm shadow-lg transform transition-transform cursor-pointer"
                      initial={{ scale: 1, rotate: item.rotate }}
                      whileHover={{ scale: 1.05, rotate: 0 }}
                      onClick={() =>
                        setSelectedMemory({ name: item.name, img: item.img })
                      }
                    >
                      <div className="aspect-square bg-gray-200 rounded-sm mb-2 overflow-hidden relative flex items-center justify-center">
                        <span className="text-4xl">🖼️</span>
                        {item.img && (
                          <img
                            alt={item.name || `Photo ${index}`}
                            className="w-full h-full object-cover absolute top-0 left-0"
                            src={item.img}
                          />
                        )}
                      </div>
                      <p className="text-black text-center font-medium text-sm">
                        {item.name || `Photo ${index}`}
                      </p>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </section>
            <section
              key="section-stats"
              className="w-full py-12 bg-black/50 backdrop-blur-sm z-10"
            >
              <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[
                  { label: "Subscribers", value: "3.23K+" },
                  { label: "Videos", value: "551+" },
                  { label: "Streams", value: "608h+" },
                  { label: "Smiles", value: "∞" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, y: 20 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileInView={{ opacity: 1, y: 0 }}
                  >
                    <span className="text-4xl font-bold text-white mb-2">
                      {stat.value}
                    </span>
                    <span className="text-gray-400">{stat.label}</span>
                  </motion.div>
                ))}
              </div>
            </section>
            <section
              key="section-thankyou-card"
              className="h-max flex flex-col items-center w-full z-10 py-12"
            >
              <motion.div className="mailcard relative max-w-2xl p-3 sm:p-6 w-[calc(100%-6rem)] h-max">
                <HeartIcon
                  className="absolute text-amber-500 -top-4 -right-4 rotate-12 sm:scale-150"
                  size={64}
                  weight="fill"
                />
                <div className="w-full h-full bg-white/90 text-black text-center px-4 py-6 sm:px-12 rounded-sm">
                  <h3 className="text-2xl font-semibold mb-4">Thank You!</h3>
                  <p className="text-base">
                    ขอบคุณสำหรับรอยยิ้มและเสียงหัวเราะที่มอบให้พวกเราเสมอมา
                    ดีใจที่ได้ติดตามและเป็นกำลังใจให้ ขอให้มีความสุขมากๆ และผลิตผลงานดีๆ
                    ออกมาให้พวกเราได้รับชมกันอีกเรื่อยๆ น้าา
                    <br />
                    <br />
                    รักและติดตามเสมอ
                    <br />
                    <a
                      className="text-amber-600 font-semibold hover:underline"
                      href="https://www.youtube.com/@ChouxCreamii"
                      rel="noreferrer"
                      target="_blank"
                    >
                      ChouxCreamii
                    </a>
                  </p>
                </div>
              </motion.div>
              <Button
                isIconOnly
                className="mt-8"
                color="warning"
                radius="full"
                size="sm"
                variant="flat"
                onPress={handleSendLove}
              >
                💛
              </Button>
            </section>
            <section
              key="section-forcontributions"
              className="h-max flex flex-col items-center w-full z-10 py-12"
            >
              <GitMergeIcon size={32} weight="fill" />
              <motion.h2
                className="text-sm font-bold mb-6 mt-4"
                initial={{ opacity: 0, y: 20 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                มีส่วนร่วมในการสร้าง ChouxCream Celebration ในปีหน้า!
              </motion.h2>
              <Button
                as="a"
                className="-mt-2"
                color="warning"
                href="https://github.com/ponlponl123/chouxcream-celebration-nextjs"
                rel="noreferrer"
                size="sm"
                target="_blank"
              >
                Fork now!
              </Button>
            </section>
          </>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            animate={{ opacity: 1, y: -120, scale: 1 }}
            className={`fixed bottom-24 left-1/2 -translate-x-1/2 text-4xl ${heart.color} z-30 pointer-events-none`}
            exit={{ opacity: 0, y: -160, scale: 0.6 }}
            initial={{ opacity: 0, y: 40, scale: 0.5 }}
            style={{ x: heart.x }}
            transition={{ duration: 2, ease: "easeOut" }}
          >
            <HeartIcon weight="fill" />
          </motion.div>
        ))}
      </AnimatePresence>
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            key="memory-modal"
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
          >
            <motion.div
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="relative bg-black/80 border border-white/10 rounded-lg max-w-lg w-[90%] p-4"
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                alt={selectedMemory.name}
                className="w-full rounded-md mb-4"
                src={selectedMemory.img}
              />
              <p className="text-white font-semibold mb-4 text-center">
                {selectedMemory.name}
              </p>
              <Button
                className="mx-auto block"
                color="warning"
                size="sm"
                onPress={() => setSelectedMemory(null)}
              >
                Close
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Page;
