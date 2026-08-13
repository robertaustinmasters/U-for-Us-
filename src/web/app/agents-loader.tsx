"use client";

import React from "react";

const KNIGHTS = [
  "Knight_Truth",
  "Knight_Fab",
  "Knight_Defense",
  "Knight_Membership",
  "Knight_DAO",
  "Knight_Funding",
  "Knight_Web",
  "Knight_Evolution",
];

const KNIGHT_DESCRIPTIONS: Record<string, string> = {
  Knight_Truth: "Audit & Verification — Waudit01 workflow",
  Knight_Fab: "Fabrication & Curriculum — Design and production",
  Knight_Defense: "Ethical Defense & Operations — Safety and missions",
  Knight_Membership: "Membership & Tiers — Community management",
  Knight_DAO: "Treasury & Governance — U4U token and voting",
  Knight_Funding: "Grants & Funding — USDA, SBIR, Innovate Alabama",
  Knight_Web: "Web & UX — Website and digital presence",
  Knight_Evolution: "Continuity & Versioning — System evolution",
};

export function AgentsLoader() {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-cyan-300 mb-2">U-for-Us Knight Mesh</h2>
        <p className="text-sm text-gray-400">
          Conductor + 8 Knights loaded as the operational mesh for truth, fabrication, defense, 
          membership, DAO, funding, web, and evolution.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {KNIGHTS.map((knight) => (
          <div
            key={knight}
            className="rounded border border-cyan-500/40 bg-slate-900/50 px-4 py-3 hover:border-cyan-400 transition"
          >
            <h3 className="font-mono text-cyan-300 font-semibold">{knight}</h3>
            <p className="text-xs text-gray-400 mt-1">
              {KNIGHT_DESCRIPTIONS[knight]}
            </p>
            <div className="mt-2 flex gap-2">
              <span className="text-xs bg-cyan-900/30 text-cyan-200 px-2 py-1 rounded">
                Active
              </span>
              <span className="text-xs bg-green-900/30 text-green-200 px-2 py-1 rounded">
                Ready
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded border border-green-500/40 bg-green-900/10 px-4 py-3">
        <h3 className="font-semibold text-green-300 mb-2">Governance Constraints</h3>
        <ul className="text-xs text-gray-300 space-y-1">
          <li>✓ Graceoverforce</li>
          <li>✓ Pure_Intent</li>
          <li>✓ No_Harm</li>
          <li>✓ No_Extraction</li>
          <li>✓ Respect_Privacy</li>
          <li>✓ Fair_Compensation</li>
          <li>✓ RegenerativeNotExtractive</li>
        </ul>
      </div>

      <div className="rounded border border-yellow-500/40 bg-yellow-900/10 px-4 py-3">
        <h3 className="font-semibold text-yellow-300 mb-2">System Status</h3>
        <div className="text-xs text-gray-300 space-y-1">
          <p>Conductor: <span className="text-green-300">Online</span></p>
          <p>Knights: <span className="text-green-300">8/8 Active</span></p>
          <p>Evolution Inbox: <span className="text-green-300">Ready</span></p>
          <p>Governance: <span className="text-green-300">Enforced</span></p>
        </div>
      </div>
    </section>
  );
}
