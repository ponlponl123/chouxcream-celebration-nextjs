import { NextResponse } from "next/server";

// Source: https://www.youtube.com/@ChouxCreamii
// Fetched at: 2026-12-14T17:06:30.742648+00:00
// Year range: 2025–2026 (focus: 2026, compare: 2025)
// 2026 Stream Hours: 398.7 hrs (139 streams; public: 330.5 hrs, member: 68.2 hrs)

const recap2026Data = {
  source: "https://www.youtube.com/@ChouxCreamii",
  fetchedAt: "2026-12-14T17:06:30.742648+00:00",
  yearRange: "2025–2026",
  channelAllTime: {
    subscribers: 4930,
    videosTab: 34,
    streamsTab: 527,
    shortsTab: 136,
    totalAllUploads: 697,
  },
  data: [
    { label: "Subscribers", y2025: 3230, y2026: 4930 },
    { label: "Videos", y2025: 1, y2026: 3 },
    { label: "Shorts", y2025: 27, y2026: 36 },
    { label: "Streams", y2025: 159, y2026: 139 },
    { label: "Stream Hours", y2025: 468, y2026: 399 },
    { label: "Total Views", y2025: 69578, y2026: 240936 },
    { label: "Posts", y2025: 120, y2026: 145 },
  ],
  activityData: [
    { label: "Jan", gaming: 5, freetalk: 9, cooking: 2, music: 3, streamHours: 58.8, totalUploads: 23 },
    { label: "Feb", gaming: 4, freetalk: 4, cooking: 2, music: 0, streamHours: 29.8, totalUploads: 11 },
    { label: "Mar", gaming: 5, freetalk: 4, cooking: 4, music: 0, streamHours: 36.9, totalUploads: 14 },
    { label: "Apr", gaming: 6, freetalk: 6, cooking: 2, music: 1, streamHours: 35.8, totalUploads: 17 },
    { label: "May", gaming: 6, freetalk: 1, cooking: 1, music: 0, streamHours: 29.0, totalUploads: 13 },
    { label: "Jun", gaming: 10, freetalk: 0, cooking: 0, music: 0, streamHours: 37.3, totalUploads: 14 },
    { label: "Jul", gaming: 11, freetalk: 5, cooking: 0, music: 2, streamHours: 36.2, totalUploads: 18 },
    { label: "Aug", gaming: 9, freetalk: 2, cooking: 3, music: 1, streamHours: 40.5, totalUploads: 18 },
    { label: "Sep", gaming: 2, freetalk: 2, cooking: 6, music: 1, streamHours: 24.6, totalUploads: 12 },
    { label: "Oct", gaming: 7, freetalk: 3, cooking: 6, music: 0, streamHours: 30.1, totalUploads: 18 },
    { label: "Nov", gaming: 4, freetalk: 8, cooking: 1, music: 0, streamHours: 24.7, totalUploads: 14 },
    { label: "Dec", gaming: 1, freetalk: 3, cooking: 2, music: 0, streamHours: 15.1, totalUploads: 6 },
  ],
  pieData: [
    { label: "Gaming", value: 65, color: "pink" },
    { label: "Horror", value: 5, color: "red" },
    { label: "FreeTalk", value: 20, color: "blue" },
    { label: "Cooking", value: 29, color: "yellow" },
    { label: "Music / Cover", value: 8, color: "olive" },
    { label: "JP Life & Culture", value: 17, color: "teal" },
    { label: "Member", value: 24, color: "purple" },
    { label: "Clips & Others", value: 10, color: "ink" },
  ],
  radarData: [
    { label: "Gaming", lscore: 25, cscore: 66 },
    { label: "FreeTalk", lscore: 100, cscore: 47 },
    { label: "Horror", lscore: 13, cscore: 5 },
    { label: "Cooking", lscore: 25, cscore: 29 },
    { label: "Music", lscore: 5, cscore: 8 },
    { label: "Member", lscore: 20, cscore: 24 },
  ],
  yearlyStats: {
    "2025": {
      uploads: { total: 187, videos: 1, streams: 159, shorts: 27 },
      streams: {
        count: 159,
        totalHours: 468.3,
        publicHours: 397.2,
        memberHours: 71.0,
        memberCount: 19,
        avgHours: 2.95,
        longestStream: {
          id: "27OXCsbKc8g",
          title: "ไลฟ์นอนกับชูครีม (ลงไลฟ์แล้วจะเเก็บเฉพาะเมม)",
          date: "20250717",
          durationHours: 11.92,
          views: 0,
          type: "streams",
          category: "member",
          memberOnly: true,
        },
      },
      views: {
        total: 69578,
        videos: 272,
        streams: 24196,
        shorts: 45110,
        avgPerUpload: 372,
      },
      membersOnlyItems: 20,
      posts: 120,
      categories: {
        uncategorized: 7,
        music: 5,
        member: 20,
        jp_life: 74,
        cooking: 25,
        freetalk: 18,
        gaming: 25,
        horror: 13,
      },
    },
    "2026": {
      uploads: { total: 178, videos: 3, streams: 139, shorts: 36 },
      streams: {
        count: 139,
        totalHours: 398.7,
        publicHours: 330.5,
        memberHours: 68.2,
        memberCount: 20,
        avgHours: 2.87,
        longestStream: {
          id: "WAiq_lyjlXw",
          title: "SLEEP STREAM นอนยันหว่าง #aggc #วีทูปเบอร์",
          date: "20260129",
          durationHours: 11.92,
          views: 0,
          type: "streams",
          category: "member",
          memberOnly: true,
        },
      },
      views: {
        total: 240936,
        videos: 2306,
        streams: 36756,
        shorts: 201874,
        avgPerUpload: 1354,
      },
      membersOnlyItems: 21,
      posts: 145,
      categories: {
        music: 8,
        freetalk: 20,
        cooking: 29,
        horror: 5,
        member: 24,
        gaming: 65,
        jp_life: 17,
        uncategorized: 10,
      },
    },
  },
  topContent: {
    mostViewedStreams: [
      { id: "6Si7e7qmgmA", title: "ไก่ทอด กับ ผักชุบแป้งทอดด #EchoriaECR #วีทูปเบอร์", date: "20260911", durationHours: 2.99, views: 1598, type: "streams", category: "cooking", memberOnly: false },
      { id: "thM8EQ1vJ3o", title: "ชูชวนชิม กลับไทยมากินKFC ไทยแลนด์ 🍗🇹🇭 #วีทูปเบอร์", date: "20261008", durationHours: 1.21, views: 1571, type: "streams", category: "cooking", memberOnly: false },
      { id: "BCy8eNiu314", title: "เปิดตลาด!!! ญี่ปุ่นมาแน้ววววววจ่ะ #วีทูปเบอร์", date: "20261009", durationHours: 4.09, views: 1490, type: "streams", category: "gaming", memberOnly: false },
      { id: "4F4-eB5_EAQ", title: "OSU! lazer Mania : เปิดห้องเล่นกับมีมี่ (เล่น3ทุ่ม-5ทุ่ม) #aggc #osu #โอสุ", date: "20260913", durationHours: 2.31, views: 1280, type: "streams", category: "gaming", memberOnly: false },
      { id: "izOQCBmbf7U", title: "มานั่งพับกระดาษงับ #วีทูปเบอร์", date: "20261005", durationHours: 2.52, views: 1238, type: "streams", category: "gaming", memberOnly: false },
    ],
    longestStreams: [
      { id: "WAiq_lyjlXw", title: "SLEEP STREAM นอนยันหว่าง #aggc #วีทูปเบอร์", date: "20260129", durationHours: 11.92, views: 0, type: "streams", category: "member", memberOnly: true },
      { id: "XcRc9z7X92Y", title: "FreeTalk คุยไปจัดห้องไป #aggc #วีทูปเบอร์", date: "20260129", durationHours: 5.46, views: 236, type: "streams", category: "freetalk", memberOnly: false },
      { id: "Kept2PXnBSo", title: "จิ้งโจร คุยไปทำความสะอาดห้องไป~ #aggc #วีทูปเบอร์", date: "20260116", durationHours: 5.39, views: 0, type: "streams", category: "member", memberOnly: true },
      { id: "2qFYsZNLYLw", title: "็ฺ🥞HBD Party🥞 ทำแพนเค้กจิ๋ว สั่งออเดอร์ให้ชูทำแพนเค้กให้ชู  #EchoriaECR #วีทูปเบอร์", date: "20260430", durationHours: 5.22, views: 196, type: "streams", category: "gaming", memberOnly: false },
      { id: "IDqHF5WZYI0", title: "สุกี้น้ำดำญี่ปุ่น หม่ำๆกัน #EchoriaECR #วีทูปเบอร์", date: "20260827", durationHours: 4.92, views: 0, type: "streams", category: "member", memberOnly: true },
    ],
    mostViewedVideosAndShorts: [
      { id: "hsJ2-7GdMDA", title: "สมัครเมมมีมี่อิ่มใจ เดือนพ.ค. รับไฟล์รูปชูชุดเมดพร้อมลายเซนต์ไปเบย #vtuberth #วีทูปเบอร์  #ชุดเมด", date: "20260527", durationHours: 0.0, views: 40576, type: "shorts", category: "member", memberOnly: false },
      { id: "RWL0xMp6lSA", title: "การข้ามถนน ญี่ปุ่น vs ไทย #vtuberth  #ญี่ปุ่น  #วีทูปเบอร์", date: "20260812", durationHours: 0.0, views: 33389, type: "shorts", category: "jp_life", memberOnly: false },
      { id: "YwjqQqn1EvE", title: "\"สีเขียว\" #ภาษาญี่ปุ่น  #vtuberth #วีทูปเบอร์", date: "20260524", durationHours: 0.01, views: 30446, type: "shorts", category: "jp_life", memberOnly: false },
      { id: "CBLuq-OA5wE", title: "แผ่นดินไหว ญี่ปุ่น VS ไทย  #vtuberth  #ญี่ปุ่น  #วีทูปเบอร์", date: "20260731", durationHours: 0.01, views: 29030, type: "shorts", category: "jp_life", memberOnly: false },
      { id: "4fM6N3mcTlE", title: "ลูกค้าชื่ออะไรนะคะ #kuukiyomi  #วีทูปเบอร์ #aggc #vtuberth", date: "20260125", durationHours: 0.01, views: 8726, type: "shorts", category: "gaming", memberOnly: false },
    ],
  },
} as const;

export async function GET() {
  return NextResponse.json(recap2026Data);
}
