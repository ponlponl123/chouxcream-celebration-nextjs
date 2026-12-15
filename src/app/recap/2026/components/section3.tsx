"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import CircularGallery from "@/components/CircularGallery";
import { EVENT_BASE, THUMB_BASE, videoUrl } from "@/config/media";
import { animateTextParallax } from "@/lib/gsap-parallax";

gsap.registerPlugin(ScrollTrigger);

export function Section3() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const videoSources = gsap.utils.toArray<HTMLElement>(
        '[aria-label="video-source"]',
      );

      gsap.set(videoSources, { opacity: 0, scale: 1 });

      const sections = gsap.utils.toArray<HTMLElement>(".section3-item");

      sections.forEach((section, i) => {
        const videoSource = videoSources[i];

        if (videoSource) {
          const videoEl = videoSource.querySelector("video");
          const playVideo = () => videoEl?.play().catch(() => {});
          const pauseVideo = () => videoEl?.pause();

          gsap
            .timeline({
              scrollTrigger: {
                trigger: section,
                start: "top 52%",
                end: "bottom 48%",
                scrub: 0.8,
                invalidateOnRefresh: true,
                onEnter: playVideo,
                onEnterBack: playVideo,
                onLeave: pauseVideo,
                onLeaveBack: pauseVideo,
              },
            })
            .to(videoSource, {
              opacity: 1,
              scale: 1.06,
              duration: 0.33,
              ease: "power2.out",
            })
            .to(videoSource, { opacity: 1, scale: 1.08, duration: 0.34 })
            .to(videoSource, {
              opacity: 0,
              scale: 1.11,
              duration: 0.33,
              ease: "power2.in",
            });
        }
        animateTextParallax(section, ".section3-title", ".section3-desc", {
          titleY: -90,
          descY: -120,
        });
      });
      ScrollTrigger.refresh();
    },
    { scope: containerRef, revertOnUpdate: true },
  );

  return (
    <div ref={containerRef}>
      <h3 className="mx-auto text-center mt-[48vh] mb-[12vh] text-7xl">
        สีสันความทรงจำในปีนี้
      </h3>
      <div className="h-[480dvh]">
        <div
          aria-label="video-backdrop"
          className="sticky top-4 left-4 w-[calc(100dvw-2rem)] h-[calc(100dvh-2rem)] bg-muted rounded-xl overflow-hidden"
        >
          <div className="absolute inset-0 z-10 bg-linear-90 from-15% to-120% from-black/95 to-transparent" />
          <div
            aria-label="video-source"
            className="absolute inset-0 opacity-0 blur-[2px]"
          >
            <video
              loop
              muted
              playsInline
              className="size-full object-cover"
              preload="metadata"
              src={videoUrl("recap/2026/Sequence%2001.mp4")}
            />
          </div>
          <div
            aria-label="video-source"
            className="absolute inset-0 opacity-0 blur-[2px]"
          >
            <video
              loop
              muted
              playsInline
              className="size-full object-cover"
              preload="metadata"
              src={videoUrl("recap/2026/Sequence%2002.mp4")}
            />
          </div>
          <div
            aria-label="video-source"
            className="absolute inset-0 opacity-0 blur-[2px]"
          >
            <video
              loop
              muted
              playsInline
              className="size-full object-cover"
              preload="metadata"
              src={videoUrl("recap/2026/Sequence%2003.mp4")}
            />
          </div>
          <div
            aria-label="video-source"
            className="absolute inset-0 opacity-0 blur-[2px]"
          >
            <video
              loop
              muted
              playsInline
              className="size-full object-cover"
              preload="metadata"
              src={videoUrl("recap/2026/Sequence%2004.mp4")}
            />
          </div>
        </div>
        {[
          {
            title: "ไลฟ์แนวตั้งสุดปั่น \n(ลืมตั้งค่า OBS)",
            description:
              "ตั้งใจจะเปิดไลฟ์คุยไปจัดห้องไปแบบปกติ แต่ดันลืมปรับตั้งค่าจนจอกลายเป็นแนวตั้ง ยืดทั้งโมเดล แฟนอาร์ต และช่องแชทไปหมด แทนที่จะปิดไลฟ์แก้ใหม่ เจ้าตัวก็เลือกสู้ชีวิตด้วยการยืดตัวสู้หน้าจอ พร้อมปั่นมุกว่าสงสัย OBS จะโดนไซเบอร์แอตแท็กหรือไม่ก็โดนภูเขากองขยะในห้องบีบจอเข้าให้แล้ว",
          },
          {
            title: "เมาคาราเมลมัคคิอาโต้ & อุเมชุอวกาศ",
            description:
              "วีรกรรมสายแพ้คาเฟอีนที่ยอมไปสั่งเซ็ตแมคโดนัลด์เพื่อเอาโค้ด Genshin ให้เพื่อนจนมึนหัวคลื่นไส้กลางไลฟ์ แถมยังแวะร้านของฝากไปคว้า 'อุเมชุอวกาศ' สีขาวจั๊วะที่ผสมคาลพิสโตะกลับมาลองแบบงงๆ",
          },
          {
            title: "กระทงปืนใหญ่นีโออาร์มสตรองฯ",
            description:
              "จากความตั้งใจปั้นกระทงมาริโมะสุดคิ้วท์ กลายเป็นงานศิลปะระดับตำนานอย่างกระทงปืนใหญ่นีโออาร์มสตรองไซโคลนเจ็ตอาร์มสตรอง ที่ส่งประกวดแล้วคว้ารางวัลจาก GiTEM มาแบบงงทั้งคนทำและคนดู",
          },
          {
            title: '"เล่นชิลๆ น่า" & ไม้กลองนวดหลัง',
            description:
              "ปากบอกทุกคนว่า *Getting Over It* วันนี้จะเล่นแบบใจเย็นและชิลสุดๆ แต่ก็ร่วงกลับจุดเริ่มต้นซ้ำแล้วซ้ำเล่า ส่วนไลฟ์ตีกลองไทโกะก็พลิกแพลงเอาไม้กลอง Nintendo มานวดหลังและแก้เมื่อยกลางไลฟ์เฉยเลย",
          },
        ].map((c, i) => (
          <section
            key={i}
            className="section3-item absolute w-dvw h-dvh flex p-12 items-center justify-center gap-6"
            style={{
              marginTop: `${100 * (i - 0.5)}vh`,
            }}
          >
            <div className="min-w-0 max-w-2xl mr-auto flex flex-col gap-6">
              <h1 className="section3-title whitespace-break-spaces text-6xl will-change-transform">
                {c.title}
              </h1>
              <span className="section3-desc text-lg block will-change-transform">
                {c.description}
              </span>
            </div>
          </section>
        ))}
      </div>

      <div
        className="shadow-transparent shadow-[0px_9rem_32rem_12rem] hover:shadow-black transition-all duration-1000 z-10"
        style={{ height: "600px", position: "relative" }}
      >
        <span className="text-center mx-auto block translate-y-26 text-xl text-muted">
          กดเพื่อดูแกลเลอรี่ภาพ
        </span>
        <CircularGallery
          intro
          openOnClick
          showTitles
          snap
          autoScroll={1}
          bend={5}
          borderRadius={0.5}
          fadeEdges={0.26}
          gap={0.32}
          itemAspect={0.46}
          itemSize={0.7}
          items={[
            {
              image: `${EVENT_BASE}/qub0jztba33h849mehosmqgmk.webp`,
              text: "【LIMITED Goods】พวงกุญแจซานต้าชู (24 ธ.ค. 2025)",
            },
            {
              image: `${EVENT_BASE}/ChouxCream_03.png`,
              text: "โหวตกล้วยให้ชูครีม เพื่อให้ชูครีมได้รูปธีมชุดว่ายน้ำ (4 ก.พ. 2026)",
            },
            {
              image: `${EVENT_BASE}/3.png`,
              text: "Tier List ผักกกก (22 เม.ย. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 051742.png`,
              text: "นอน (29 ม.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/IMG_1016.jpg`,
              text: "แพนเค้ก (30 เม.ย. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 051634.png`,
              text: "Valentine's Event : ให้ช็อคโกแลต + แปะหัวใจบนตัวชูครีม (14 ก.พ. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 045753.png`,
              text: "เปิดตลาด!!! ญี่ปุ่นมาแน้ววววววจ่ะ (9 ต.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 045342.png`,
              text: "กองจิ้งโจรจัดห้อง ประกอบราวแขวนผ้า (26 พ.ย. 2026)",
            },
            {
              image: `${THUMB_BASE}/20260108-pRsHOeouUPA-live-206.jpg`,
              text: "เล่าเรื่องกินกันทั้งอาทิตย์ช่วงปีใหม่ญี่ปุ่น (8 ม.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 050436.png`,
              text: "ไลฟ์ผ่านมือถือหลังกลับไทยครั้งแรก (2 ต.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 050306.png`,
              text: "24 กิโล! แกะกล่องพัสดุทางเรือจากไทย จูกีมขนอะไรมาญี่ปุ่นบ้างนะ (29 พ.ย. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 052109.png`,
              text: "ปีนเขากับสาวๆกัน! (31 ม.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/vts_2026-06-24_20-09-0790.png`,
              text: "เอาข้าวไข่เจียวมาเสิร์ฟงับบบบ (24 มิ.ย. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 051352.png`,
              text: "RolePlay : น้องเมดชูครีม พร้อมปรนนิบัตินายท่านเจ้าค่ะ (13 มี.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/YOUTUBE_-_2026-07-08T021442.954.png`,
              text: "ที่ระลึกอีเว้นท์ 7.7 (7 ก.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 051049.png`,
              text: "Typing Study 01 ฝึกพิมพ์ไม่มองแป้น (18 พ.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 050604.png`,
              text: "เปิดกล้อง ทำแกงกะหรี่ญี่ปุ่น! (21 ก.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 051217.png`,
              text: "ตั้งวงเล่นไพ่! @NancyGimme2000 @Bitscuits_La_Cielhare (21 เม.ย. 2026)",
            },
            {
              image: `${THUMB_BASE}/20260713-b-9EoYUbDB0-live-241.jpg`,
              text: "หอนเพลง (private) (13 ก.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/9115147856a2226b.png`,
              text: "ที่ระลึกเขียนชื่อญี่ปุ่น (18 ก.ย. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 051518.png`,
              text: "กลิ้งๆสโนว์บอร์ด (19 ก.พ. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 050926.png`,
              text: "วันเกิดกาตุ่ย!! (9 มิ.ย. 2026)",
            },
            {
              image: `${EVENT_BASE}/Choux_Goods.png`,
              text: "ประมูลตุ๊กตามีมี่ ที่ถูกย่ำยีมาตลอด 1 ปี (11 ต.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/Illustration2.png`,
              text: "ที่ระลึกก้อนผีโง่มีมี่ (29 ต.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/HW27kFRbwAABKRc.png`,
              text: "ที่ระลึกป๊อกกี้เดย์คับป๋มมม (12 พ.ย. 2026)",
            },
            {
              image: `${EVENT_BASE}/Screenshot 2026-12-15 052327.png`,
              text: "ทำอาหารกับเชฟญี่ปุ่น!! @yuna_akashima (9 มี.ค. 2026)",
            },
            {
              image: `${EVENT_BASE}/6.png`,
              text: "Tier List ผลม้ายยยยย (24 เม.ย. 2026)",
            },
            {
              image: `${EVENT_BASE}/Bouquet-2026-11-24-23-23-55-9d34e72d7d2f49adbb2ed3fe98882f4b.png`,
              text: "กระทงชูครีม (24 พ.ย. 2026)",
            },
            {
              image: `${EVENT_BASE}/Bouquet-2026-11-24-23-46-01-38157e38bd05446a9ade39119a7c3f78.png`,
              text: "กระทงชูครีม (24 พ.ย. 2026)",
            },
            {
              image: `${EVENT_BASE}/Bouquet-2026-11-24-23-59-44-4352d4fa54b44fec81a92299baa1dbda.png`,
              text: "กระทงชูครีม (24 พ.ย. 2026)",
            },
            {
              image: `${EVENT_BASE}/Bouquet-2026-11-25-00-10-47-b0a317a632844a1b881f973d499ca8fc.png`,
              text: "กระทงชูครีม (25 พ.ย. 2026)",
            },
          ]}
          scrollEase={0.01}
          scrollSpeed={5}
          shadow={0.24}
          textColor="#ffffff"
          wave={1}
        />
      </div>
    </div>
  );
}
