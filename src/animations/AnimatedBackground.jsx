// src/animations/AnimatedBackground.jsx
import { memo } from 'react';

/**
 * Single global animated background mounted once in Layout.
 * GPU-only animations: transform + opacity — no reflows, no repaints.
 *
 * Light mode: soft blue-white with subtle azure glow
 * Dark mode:  deep navy with elegant electric-blue neon glow
 */
export const AnimatedBackground = memo(function AnimatedBackground() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* ── Base canvas ── */}
      <div className="absolute inset-0 bg-[#f0f6ff] dark:bg-[#04080f] transition-colors duration-700" />

      {/* ── Light mode: soft azure haze top-left ── */}
      <div
        className="absolute -top-60 -left-60 w-[700px] h-[700px] rounded-full
                   opacity-50 dark:opacity-0 transition-opacity duration-700
                   animate-float-slow"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.18) 0%, rgba(147,197,253,0.08) 50%, transparent 75%)',
          filter: 'blur(70px)',
          willChange: 'transform',
        }}
      />

      {/* ── Light mode: pale blue bottom-right ── */}
      <div
        className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full
                   opacity-40 dark:opacity-0 transition-opacity duration-700
                   animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(96,165,250,0.2) 0%, rgba(191,219,254,0.06) 55%, transparent 75%)',
          filter: 'blur(60px)',
          willChange: 'transform',
          animationDelay: '-4s',
        }}
      />

      {/* ── Dark mode: deep electric-blue glow — primary (top-left) ── */}
      <div
        className="absolute -top-48 -left-48 w-[650px] h-[650px] rounded-full
                   opacity-0 dark:opacity-100 transition-opacity duration-700
                   animate-pulse-glow"
        style={{
          background: 'radial-gradient(circle, rgba(37,99,235,0.55) 0%, rgba(29,78,216,0.25) 40%, transparent 70%)',
          filter: 'blur(80px)',
          willChange: 'transform, opacity',
        }}
      />

      {/* ── Dark mode: neon accent bottom-right ── */}
      <div
        className="absolute -bottom-44 -right-44 w-[580px] h-[580px] rounded-full
                   opacity-0 dark:opacity-80 transition-opacity duration-700
                   animate-float"
        style={{
          background: 'radial-gradient(circle, rgba(96,165,250,0.45) 0%, rgba(37,99,235,0.2) 45%, transparent 70%)',
          filter: 'blur(75px)',
          willChange: 'transform',
          animationDelay: '-3s',
        }}
      />

      {/* ── Dark mode: center deep glow ── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                   w-[500px] h-[500px] rounded-full
                   opacity-0 dark:opacity-30 transition-opacity duration-700
                   animate-float-slow"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 65%)',
          filter: 'blur(90px)',
          willChange: 'transform',
          animationDelay: '-7s',
        }}
      />

      {/* ── Subtle grid overlay — consistent across modes ── */}
      <div
        className="absolute inset-0 opacity-[0.018] dark:opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(37,99,235,1) 1px, transparent 1px),' +
            'linear-gradient(90deg, rgba(37,99,235,1) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
    </div>
  );
});
