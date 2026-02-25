// ตัวเลือกที่ 2: Minimal Bar Loader (แถบเล็กๆ ด้านบน)
export function MinimalBarLoader() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-gray-100 dark:bg-gray-800">
      <div className="h-full bg-gray-900 dark:bg-white animate-[loading_1s_ease-in-out_infinite]" style={{
        background: 'linear-gradient(90deg, transparent, currentColor, transparent)',
        width: '50%',
        animation: 'loading 1.5s ease-in-out infinite'
      }} />
      <style jsx>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
}
