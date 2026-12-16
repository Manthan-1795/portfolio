/**
 * Restrained atmospheric backdrop for deep navy + indigo/cyan depth.
 * Kept static and lightweight so content remains the focus.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-soft-grid opacity-35 [mask-image:radial-gradient(ellipse_at_50%_15%,black_25%,transparent_75%)]" />
      <div className="absolute -top-40 right-[-8%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.12),rgba(139,92,246,0.08)_45%,transparent_72%)] blur-3xl hidden sm:block" />
      <div className="absolute bottom-[-15%] left-[-8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.07),rgba(99,102,241,0.08)_50%,transparent_75%)] blur-3xl hidden sm:block" />
    </div>
  );
}
