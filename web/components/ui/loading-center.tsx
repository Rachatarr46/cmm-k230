// ตัวเลือกที่ 4: Centered Minimal (มีข้อความเล็กๆ)
export function CenteredMinimal() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm">
      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
        <span className="font-light">Loading...</span>
      </div>
    </div>
  );
}
