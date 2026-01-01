"use client";

import OrganismCanvas from "../components/OrganismCanvas";
import ControlPanel from "../components/ControlPanel";
import SystemThoughts from "../components/SystemThoughts";

export default function Page() {
  return (
    <div className="relative flex h-screen bg-black text-white overflow-hidden">

      {/* ================= HEADER ================= */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 text-center z-50 pointer-events-none">
        <h1 className="text-xl md:text-2xl font-semibold tracking-[0.35em] text-cyan-300">
          DISTRIBUTED SYSTEM SIMULATOR
        </h1>

        <div className="mt-2 h-px w-72 mx-auto bg-cyan-400/30" />

        <p className="mt-2 text-[11px] tracking-widest text-emerald-400 uppercase">
          System Status: Stable
        </p>

        <p className="mt-1 text-[11px] text-gray-400">
          Real-time cascading failure visualization
        </p>
      </div>

      
      {/* ================= LEFT PANEL ================= */}
      <div className="w-[300px] border-r border-white/10 relative z-40">
        <ControlPanel />
      </div>

      {/* ================= CENTER CANVAS ================= */}
      <div className="flex-1 relative">
        <OrganismCanvas />

        {/* HOW TO USE (ONLY ONE INSTRUCTION) */}
        <div
          className="
            absolute bottom-8 left-1/2 -translate-x-1/2
            bg-black/60 backdrop-blur-md
            border border-white/10
            rounded-full
            px-6 py-2
            text-xs text-gray-300
            shadow-lg
            z-30
          "
        >
          👉 Trigger a failure on the left and observe cascading impact
        </div>
      </div>

      {/* ================= RIGHT PANEL ================= */}
      <div className="w-[360px] border-l border-white/10 z-40">
        <SystemThoughts />
      </div>

      {/* ================= ARCHITECTURE INFO ================= */}
      <div
        className="
          absolute top-28 right-[380px]
          w-[280px]
          bg-black/60 backdrop-blur-lg
          border border-white/10
          rounded-xl
          p-4
          text-xs text-gray-300
          z-40
        "
      >
        <h3 className="text-white font-semibold mb-2">
          System Architecture
        </h3>

        <ul className="space-y-2">
          <li>🔐 <b>AUTH</b> — Authentication & access control</li>
          <li>⚙️ <b>API</b> — Business logic & orchestration</li>
          <li>🗄️ <b>DB</b> — Persistent storage</li>
        </ul>

        <div className="mt-3 pt-3 border-t border-white/10 text-[11px] text-gray-400">
          Failure example:
          <br />
          AUTH ↓ API ↓ DB
        </div>
      </div>

      {/* ================= LEGEND ================= */}
      <div
        className="
          absolute bottom-6 left-6
          bg-black/70
          border border-white/10
          rounded-xl
          p-4
          text-xs text-gray-300
          space-y-2
          z-40
        "
      >
        <h3 className="text-white font-semibold mb-2">Legend</h3>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-cyan-400"></span>
          Healthy Service
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-orange-400"></span>
          Stressed / Overloaded
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          Critical Failure
        </div>

        <div className="flex items-center gap-2">
          <span className="w-6 h-[2px] bg-white/40"></span>
          Dependency Flow
        </div>
      </div>

      {/* ================= FOOTNOTE ================= */}
      <div
        className="
          absolute bottom-6 right-[380px]
          text-[10px] text-gray-500
          max-w-[260px]
          z-40
        "
      >
        Inspired by real SRE incident patterns in cloud-native
        distributed systems (cascading failures, backpressure).
      </div>
    </div>
  );
}
