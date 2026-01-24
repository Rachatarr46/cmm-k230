export function DotPattern({ className }: { className?: string }) {
  return (
    <div
      className={className}
      style={{
        backgroundImage: 'radial-gradient(rgba(0,0,0,0.1) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    />
  );
}
