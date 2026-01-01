export type SystemNode = {
  id: "auth" | "api" | "db";
  health: number;   // 0 → 1
  stress: number;   // 0 → 1
};

/**
 * SINGLE SOURCE OF TRUTH
 * Canvas + Controls + Logic all read this
 */
export const systemNodes: SystemNode[] = [
  { id: "auth", health: 1, stress: 0 },
  { id: "api",  health: 1, stress: 0 },
  { id: "db",   health: 1, stress: 0 },
];

/* ===============================
   FAILURE ACTIONS
=============================== */

export function crashNode(id: SystemNode["id"]) {
  const node = systemNodes.find(n => n.id === id);
  if (!node) return;

  node.health = 0.2;
  node.stress = 1;
}

export function overloadNode(id: "api") {
  const node = systemNodes.find(n => n.id === id);
  if (!node) return;

  node.stress = Math.min(1, node.stress + 0.7);
  node.health = Math.max(0.4, node.health - 0.2);
}

export function stressNode(id: "db") {
  const node = systemNodes.find(n => n.id === id);
  if (!node) return;

  node.stress = Math.min(1, node.stress + 0.8);
}

/* ===============================
   SYSTEM RECOVERY
=============================== */

export function healAll() {
  systemNodes.forEach(n => {
    n.health = 1;
    n.stress = 0;
  });
}

/* ===============================
   SYSTEM TICK (VERY IMPORTANT)
   Call this EVERY FRAME
=============================== */

export function tickSystem() {
  systemNodes.forEach(n => {
    // Stress slowly damages health
    if (n.stress > 0.3) {
      n.health -= n.stress * 0.005;
    }

    // Natural recovery
    if (n.stress < 0.2 && n.health < 1) {
      n.health += 0.01;
    }

    // Stress decay
    n.stress *= 0.98;

    // Clamp
    n.health = Math.max(0, Math.min(1, n.health));
    n.stress = Math.max(0, Math.min(1, n.stress));
  });
}
