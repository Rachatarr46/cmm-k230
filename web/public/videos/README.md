# Videos Folder

วางไฟล์วิดีโอและรูป thumbnail สำหรับแสดงในหน้า Home ที่นี่

## ไฟล์ที่ต้องการ

### วิดีโอ (Video Files)
- `video-1.mp4` - Building an AI Car - K230 Board Tutorial (10:30)
- `video-2.mp4` - AI Robot Car - K230 Complete Guide (15:45)
- `video-3.mp4` - K230 AI Vision Demo (08:20)
- `video-4.mp4` - Smart Robot Car in Action (12:15)

### Thumbnail Images (รูปปก)
- `thumb-1.jpg` - รูปปกสำหรับ video-1
- `thumb-2.jpg` - รูปปกสำหรับ video-2
- `thumb-3.jpg` - รูปปกสำหรับ video-3
- `thumb-4.jpg` - รูปปกสำหรับ video-4

## ขนาดรูปที่แนะนำ
- **Thumbnail**: 1280x720 px (16:9 aspect ratio)
- **Format**: JPG หรือ PNG
- **ขนาดไฟล์**: < 500 KB เพื่อการโหลดเร็ว

## วิธีเพิ่มวิดีโอใหม่

1. วางไฟล์ `.mp4` ลงในโฟลเดอร์นี้
2. วางรูป thumbnail ที่มีชื่อตรงกัน
3. แก้ไข `web/data/videos.ts` เพื่อเพิ่มข้อมูลวิดีโอใหม่:

```typescript
{
  id: "5",
  title: "ชื่อวิดีโอ",
  description: "คำอธิบาย",
  thumbnail: "/videos/thumb-5.jpg",
  videoSrc: "/videos/video-5.mp4",
  duration: "10:00"
}
```
