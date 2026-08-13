export type KnightName =
  | "Knight_Truth"
  | "Knight_Fab"
  | "Knight_Defense"
  | "Knight_Membership"
  | "Knight_DAO"
  | "Knight_Funding"
  | "Knight_Web"
  | "Knight_Evolution";

export interface KnightResponse {
  knight: KnightName;
  output: string;
}

export interface ConductorResult {
  routing: KnightName[];
  outputs: KnightResponse[];
  integrated: string;
  evolutionNote: string;
  auditBlock: AuditBlock;
}

export interface AuditBlock {
  timestamp: string;
  conductorSignature: string;
  inputLineage: string[];
  confidenceState: Record<string, number>;
  harmonyIndex: number;
}

export class Conductor {
  governance = [
    "Graceoverforce",
    "Pure_Intent",
    "No_Harm",
    "No_Extraction",
    "Respect_Privacy",
    "Fair_Compensation",
    "RegenerativeNotExtractive",
  ];

  route(request: string): KnightName[] {
    const r = request.toLowerCase();
    const routes: KnightName[] = [];

    if (r.includes("audit") || r.includes("verify")) routes.push("Knight_Truth");
    if (r.includes("fabrication") || r.includes("3d")) routes.push("Knight_Fab");
    if (r.includes("mission") || r.includes("drone")) routes.push("Knight_Defense");
    if (r.includes("membership") || r.includes("tier")) routes.push("Knight_Membership");
    if (r.includes("treasury") || r.includes("dao")) routes.push("Knight_DAO");
    if (r.includes("grant") || r.includes("funding")) routes.push("Knight_Funding");
    if (r.includes("website") || r.includes("page")) routes.push("Knight_Web");
    if (r.includes("version") || r.includes("evolution")) routes.push("Knight_Evolution");

    return routes.length > 0 ? routes : ["Knight_Truth"];
  }

  async handle(
    request: string,
    callKnight: (k: KnightName, r: string) => Promise<string>
  ): Promise<ConductorResult> {
    const routing = this.route(request);
    const outputs: KnightResponse[] = [];

    for (const k of routing) {
      const out = await callKnight(k, request);
      outputs.push({ knight: k, output: out });
    }

    const integrated = this.integrate(outputs);
    const evolutionNote = "Store in Evolution Inbox (Waudit01 light pass recommended).";
    const auditBlock = this.generateAuditBlock(routing, outputs);

    return { routing, outputs, integrated, evolutionNote, auditBlock };
  }

  integrate(outputs: KnightResponse[]): string {
    return outputs.map(o => `[#${o.knight}]\n${o.output}`).join("\n\n");
  }

  private generateAuditBlock(routing: KnightName[], outputs: KnightResponse[]): AuditBlock {
    return {
      timestamp: new Date().toISOString(),
      conductorSignature: "Conductor v1.0.0",
      inputLineage: routing,
      confidenceState: this.calculateConfidence(outputs),
      harmonyIndex: this.calculateHarmony(outputs),
    };
  }

  private calculateConfidence(outputs: KnightResponse[]): Record<string, number> {
    const confidence: Record<string, number> = {};
    for (const output of outputs) {
      confidence[output.knight] = 0.85; // Default confidence
    }
    return confidence;
  }

  private calculateHarmony(outputs: KnightResponse[]): number {
    // Simplified harmony calculation
    return outputs.length > 0 ? 0.9 : 0.5;
  }

  verifyGovernance(request: string): boolean {
    // Check if request violates governance constraints
    const violations = [
      "coerce",
      "manipulate",
      "extract",
      "harm",
      "exploit",
    ];

    const r = request.toLowerCase();
    return !violations.some(v => r.includes(v));
  }
}
