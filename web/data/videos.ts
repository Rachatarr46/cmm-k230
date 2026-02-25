export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoSrc?: string;       // สำหรับไฟล์ local (คลิป 1)
  youtubeId?: string;      // สำหรับ YouTube (คลิป 2)
  duration?: string;
}

export const videos: Video[] = [
  {
    id: "1",
    title: "การจัดอบรม Ai Robot Car - CMM-K230 ที่วิทยาลัยเทคนิคลำพูน",
    description: "AI Robot Car Training Workshop at CMM-K230 Technical College Lamphun",
    thumbnail: "/videos/Thumbnail - 1.png",
    youtubeId: "4JbH8UAKBJk",
    duration: "0:46",
  },
  {
    id: "2",
    title: "แนะนำการใช้งานเว็บสำหรับบอร์ด CMM-K230",
    description: "Web tutorial for CMM-K230 board",
    thumbnail: "/videos/Thumbnail - 3.png",
    youtubeId: "rfEpIeb5OTg",
    duration: "17:03",
  },
];
