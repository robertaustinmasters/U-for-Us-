from typing import List, Dict, Callable, Awaitable
from datetime import datetime

KnightName = str

class Conductor:
    governance = [
        "Graceoverforce",
        "Pure_Intent",
        "No_Harm",
        "No_Extraction",
        "Respect_Privacy",
        "Fair_Compensation",
        "RegenerativeNotExtractive",
    ]

    def route(self, request: str) -> List[KnightName]:
        r = request.lower()
        routes = []

        if "audit" in r or "verify" in r:
            routes.append("Knight_Truth")
        if "fabrication" in r or "3d" in r:
            routes.append("Knight_Fab")
        if "mission" in r or "drone" in r:
            routes.append("Knight_Defense")
        if "membership" in r or "tier" in r:
            routes.append("Knight_Membership")
        if "treasury" in r or "dao" in r:
            routes.append("Knight_DAO")
        if "grant" in r or "funding" in r:
            routes.append("Knight_Funding")
        if "website" in r or "page" in r:
            routes.append("Knight_Web")
        if "version" in r or "evolution" in r:
            routes.append("Knight_Evolution")

        return routes if routes else ["Knight_Truth"]

    async def handle(
        self,
        request: str,
        call_knight: Callable[[KnightName, str], Awaitable[str]],
    ) -> Dict:
        routing = self.route(request)
        outputs = []

        for k in routing:
            out = await call_knight(k, request)
            outputs.append({"knight": k, "output": out})

        integrated = self.integrate(outputs)
        evolution_note = "Store in Evolution Inbox (Waudit01 light pass recommended)."
        audit_block = self.generate_audit_block(routing, outputs)

        return {
            "routing": routing,
            "outputs": outputs,
            "integrated": integrated,
            "evolution_note": evolution_note,
            "audit_block": audit_block,
        }

    def integrate(self, outputs: List[Dict]) -> str:
        return "\n\n".join([f"[#{o['knight']}]\n{o['output']}" for o in outputs])

    def generate_audit_block(self, routing: List[KnightName], outputs: List[Dict]) -> Dict:
        return {
            "timestamp": datetime.utcnow().isoformat(),
            "conductor_signature": "Conductor v1.0.0",
            "input_lineage": routing,
            "confidence_state": self.calculate_confidence(outputs),
            "harmony_index": self.calculate_harmony(outputs),
        }

    def calculate_confidence(self, outputs: List[Dict]) -> Dict[str, float]:
        confidence = {}
        for output in outputs:
            confidence[output["knight"]] = 0.85  # Default confidence
        return confidence

    def calculate_harmony(self, outputs: List[Dict]) -> float:
        return 0.9 if outputs else 0.5

    def verify_governance(self, request: str) -> bool:
        violations = ["coerce", "manipulate", "extract", "harm", "exploit"]
        r = request.lower()
        return not any(v in r for v in violations)
