export default function Header() {
  return (
    <header className="border-b bg-white dark:bg-gray-900 sticky top-0 z-40 pl-20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Title - centered now */}
          <div className="flex-1 text-center">
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
              K230 Board
            </h1>
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 hidden sm:block">
              Canmv K230 AI SoC Development Board
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
