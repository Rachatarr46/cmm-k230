import { cn } from "@/lib/utils";

export interface BentoGridProps {
  className?: string;
  children?: React.ReactNode;
}

export function BentoGrid({ className, children }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
}

export interface BentoGridItemProps {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export function BentoGridItem({
  className,
  title,
  description,
  header,
  icon,
  children,
}: BentoGridItemProps) {
  return (
    <div
      className={cn(
        "rounded-lg group/bento hover:shadow-lg transition duration-200 border border-gray-200 dark:border-gray-800 bg-white dark:bg-black overflow-hidden cursor-pointer flex flex-col",
        className
      )}
    >
      {header}
      <div className="p-3 flex-1 flex flex-col">
        {icon}
        <div className="font-sans font-semibold text-neutral-700 dark:text-neutral-300 text-sm mb-1 line-clamp-2 min-h-[2.5rem]">
          {title}
        </div>
        <div className="font-sans font-normal text-neutral-500 text-xs dark:text-neutral-400 line-clamp-1 mb-2">
          {description}
        </div>
        {children}
      </div>
    </div>
  );
}
