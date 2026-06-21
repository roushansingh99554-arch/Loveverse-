// components/ui/AmbientOrbs.js
// Decorative blurred gradient orbs that sit behind all content.

export default function AmbientOrbs() {
  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div
        className="absolute rounded-full blur-[80px] opacity-30 animate-float1"
        style={{
          width: 420,
          height: 420,
          top: -120,
          left: -100,
          background: 'var(--c-accent1)',
        }}
      />
      <div
        className="absolute rounded-full blur-[80px] opacity-30 animate-float2"
        style={{
          width: 380,
          height: 380,
          bottom: -100,
          right: -100,
          background: 'var(--c-accent3)',
        }}
      />
      <div
        className="absolute rounded-full blur-[80px] opacity-25 animate-float1"
        style={{
          width: 300,
          height: 300,
          top: '40%',
          left: '60%',
          background: 'var(--c-accent2)',
          animationDirection: 'reverse',
        }}
      />
    </div>
  );
}
