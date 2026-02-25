// ตัวเลือกที่ 3: Mini Spinner (วงกลมเล็กๆ)
export function MiniSpinner() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm">
      <div className="w-6 h-6 border-2 border-gray-200 dark:border-gray-700 border-t-gray-800 dark:border-t-white rounded-full animate-spin"></div>
    </div>
  );
}
