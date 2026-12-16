export function BentoGrid({ children, className = '' }) {
  return (
    <div className={`grid grid-cols-1 gap-4 md:grid-cols-6 lg:gap-5 ${className}`}>
      {children}
    </div>
  );
}
