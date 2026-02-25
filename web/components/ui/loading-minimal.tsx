// ตัวเลือกที่ 1: Minimal Dot Loader (มินิมอลที่สุด)
export function MinimalDotLoader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm">
      <div className="flex gap-1.5">
        <div className="w-1.5 h-1.5 bg-gray-800 dark:bg-white rounded-full animate-pulse" style={{ animationDelay: '0ms' }}></div>
        <div className="w-1.5 h-1.5 bg-gray-800 dark:bg-white rounded-full animate-pulse" style={{ animationDelay: '150ms' }}></div>
        <div className="w-1.5 h-1.5 bg-gray-800 dark:bg-white rounded-full animate-pulse" style={{ animationDelay: '300ms' }}></div>
      </div>
    </div>
  );
}
