"use client";

import {
  crashNode,
  overloadNode,
  stressNode,
  healAll,
} from "../engine/systemState";
import { pushEvent } from "../engine/systemEvents";

export default function ControlPanel() {
  return (
    <div
      className="
        absolute top-20 left-6
        w-[280px]
        bg-black/60 backdrop-blur-xl
        border border-white/10
        rounded-2xl
        p-4
        space-y-4
        text-white
        shadow-[0_0_40px_rgba(0,255,255,0.05)]
      "
    >
      {/* HEADER */}
      <div>
        <h2 className="text-lg font-semibold tracking-wide">
          System Controls
        </h2>
        <p className="text-[11px] text-gray-400 mt-1 leading-relaxed">
          Manually inject failures into individual services to observe
          how issues cascade through dependent systems.
        </p>
      </div>

      {/* FAILURE ACTIONS */}
      <div className="space-y-2">
        <p className="text-[10px] uppercase tracking-widest text-gray-500">
          Failure Injection
        </p>

        <button
          onClick={() => {
            crashNode("auth");
            pushEvent("🔥 AUTH service crashed manually");
          }}
          className="
            w-full py-2 rounded-lg
            bg-red-600/90 hover:bg-red-700
            transition
            shadow-[0_0_12px_rgba(255,0,0,0.25)]
          "
        >
          🔥 Crash AUTH
        </button>

        <button
          onClick={() => {
            overloadNode("api");
            pushEvent("⚠️ API overloaded manually");
          }}
          className="
            w-full py-2 rounded-lg
            bg-orange-500/90 hover:bg-orange-600
            transition
            shadow-[0_0_12px_rgba(255,165,0,0.25)]
          "
        >
          ⚠️ Overload API
        </button>

        <button
          onClick={() => {
            stressNode("db");
            pushEvent("💥 Database stressed manually");
          }}
          className="
            w-full py-2 rounded-lg
            bg-purple-600/90 hover:bg-purple-700
            transition
            shadow-[0_0_12px_rgba(170,0,255,0.25)]
          "
        >
          💥 Stress DB
        </button>
      </div>

      {/* DIVIDER */}
      <div className="h-px bg-white/10" />

      {/* RECOVERY */}
      <div className="space-y-2">
        <p className="text-[10px] uppercase tracking-widest text-gray-500">
          Recovery
        </p>

        <button
          onClick={() => {
            healAll();
            pushEvent("✅ System recovery initiated");
          }}
          className="
            w-full py-2 rounded-lg
            bg-emerald-600/90 hover:bg-emerald-700
            transition
            shadow-[0_0_14px_rgba(0,255,150,0.25)]
          "
        >
          ♻️ Recover System
        </button>

        <p className="text-[11px] text-gray-400 leading-snug">
          Gradually restores service health and clears accumulated stress
          across the system.
        </p>
      </div>
    </div>
  );
}
