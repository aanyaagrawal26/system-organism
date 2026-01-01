"use client";
import { useEffect, useRef } from "react";
import { systemNodes, tickSystem } from "../engine/systemState";

export default function OrganismCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;

    canvas.width = window.innerWidth * 0.7;
    canvas.height = window.innerHeight;

    let shake = 0;

    const animate = () => {
      tickSystem();

      const degraded = systemNodes.some(n => n.health < 0.6);
const apiNode = systemNodes.find(n => n.id === "api");
const apiFailing = apiNode && apiNode.health < 0.5;

      /* ================= BACKGROUND ================= */
      ctx.fillStyle = degraded
        ? "rgba(60,0,0,0.35)"
        : "rgba(0,10,15,0.35)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
// VIGNETTE
const gradient = ctx.createRadialGradient(
  canvas.width / 2,
  canvas.height / 2,
  200,
  canvas.width / 2,
  canvas.height / 2,
  canvas.width
);
gradient.addColorStop(0, "rgba(0,0,0,0)");
gradient.addColorStop(1, "rgba(0,0,0,0.35)");
ctx.fillStyle = gradient;
ctx.fillRect(0, 0, canvas.width, canvas.height);

      /* ================= GRID ================= */
      ctx.strokeStyle = "rgba(255,255,255,0.03)";
      ctx.lineWidth = 1;

      for (let x = 0; x < canvas.width; x += 60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      for (let y = 0; y < canvas.height; y += 60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      /* ================= CAMERA SHAKE ================= */
     if (apiFailing) {
  shake = Math.min(shake + (1 + apiNode!.stress * 2), 18);
}
 else if (degraded) {
  // mild instability
  shake = Math.min(shake + 0.4, 5);
} else {
  shake *= 0.88;
}

      ctx.save();
      ctx.translate(
        (Math.random() - 0.5) * shake,
        (Math.random() - 0.5) * shake
      );
      shake *= 0.9;

      /* ================= STATUS ================= */
      const severity =
        systemNodes.some(n => n.health < 0.3) ? "CRITICAL" :
        systemNodes.some(n => n.health < 0.6) ? "DEGRADED" :
        "STABLE";

      const statusColor =
        severity === "CRITICAL" ? "#ff0033" :
        severity === "DEGRADED" ? "#ffaa00" :
        "#44ffcc";

     

      /* ================= NODE POSITIONS ================= */
      const positions = {
        auth: { x: 200, y: 200 },
        api:  { x: 450, y: 350 },
        db:   { x: 200, y: 520 },
      };

      /* ================= CONNECTIONS ================= */
      ctx.lineWidth = 2;
      systemNodes.forEach(a => {
        systemNodes.forEach(b => {
          if (a.id !== b.id) {
            const pulse = Math.sin(Date.now() / 120) * 0.15;

ctx.strokeStyle =
  a.health < 0.5 || b.health < 0.5
    ? `rgba(255,60,60,${0.5 + pulse})`
    : `rgba(180,255,255,${0.08 + pulse})`;

            ctx.beginPath();
            ctx.moveTo(positions[a.id].x, positions[a.id].y);
            ctx.lineTo(positions[b.id].x, positions[b.id].y);
            if (a.id === "auth" && b.id === "api" && a.health < 0.5) {
  ctx.lineWidth = 4;
}
if (a.id === "db" && b.id === "api" && a.stress > 0.6) {
  ctx.lineWidth = 3;
}

            ctx.stroke();
          }
        });
      });

      /* ================= NODES ================= */
      systemNodes.forEach(n => {
        const { x, y } = positions[n.id];
        const pulse =
  Math.sin(Date.now() / (n.health < 0.6 ? 80 : 160)) * (6 + n.stress * 10);


        const base = n.id === "api" ? 30 : 22;
        const r = base + n.stress * 25 + pulse;

        const nodeColor =
          n.health < 0.4 ? "#ff0033" :
          n.stress > 0.6 ? "#ff9900" :
          "#00ffee";

        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
       ctx.shadowBlur = apiFailing && n.id === "api" ? 70 : 45;

        ctx.shadowColor = nodeColor;
        const nodeGradient = ctx.createRadialGradient(x, y, 5, x, y, r);
nodeGradient.addColorStop(0, "#ffffff");
nodeGradient.addColorStop(1, nodeColor);

ctx.fillStyle = nodeGradient;
ctx.fill();

        // Label
        ctx.font = "14px monospace";
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.fillText(n.id.toUpperCase(), x, y + r + 20);
      });

      ctx.restore();
      requestAnimationFrame(animate);
    };

    animate();
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0" />;
}
