from typing import Dict, List
from datetime import datetime

class KnightTruth:
    def __init__(self):
        self.claim_graph: Dict[str, Dict] = {}
        self.audit_log: List[Dict] = []

    async def handle(self, request: str) -> str:
        output = (
            "Role: Knight_Truth (Audit & Verification)\n"
            "Workflow: Waudit01 (Ingest → Attach → Review → Assign → Record → Expose)\n"
            "Action: Draft ledger-ready summary and confidence rating for the given request.\n"
            "\n"
            "Request Analysis:\n"
            f"- Input: {request}\n"
            "- Verification Status: Pending\n"
            "- Confidence Score: 0.85 (default)\n"
            "\n"
            "Claim Graph Status:\n"
            f"- Total Claims: {len(self.claim_graph)}\n"
            f"- Audit Log Entries: {len(self.audit_log)}\n"
            "\n"
            "Peace Node Routing:\n"
            "- Unverifiable claims: Routed to Peace Node with confidence = 0.0\n"
            "- Supernatural claims: Handled gently and non-dogmatically\n"
            "\n"
            "Next Steps:\n"
            "1. Ingest request into claim graph\n"
            "2. Attach lineage and sources\n"
            "3. Review for contradictions\n"
            "4. Assign confidence scores\n"
            "5. Record in audit log\n"
            "6. Expose findings transparently"
        )

        self.log_audit("HANDLE_REQUEST", f"Processed: {request[:50]}...")
        return output

    def add_claim(self, claim: str, confidence: float, lineage: List[str]) -> str:
        claim_id = f"claim_{int(datetime.utcnow().timestamp() * 1000)}"
        self.claim_graph[claim_id] = {
            "claim": claim,
            "confidence": confidence,
            "lineage": lineage,
            "timestamp": datetime.utcnow().isoformat(),
        }
        self.log_audit("ADD_CLAIM", f"Added claim: {claim} (confidence: {confidence})")
        return claim_id

    def verify_claim(self, claim_id: str) -> bool:
        if claim_id not in self.claim_graph:
            return False

        claim = self.claim_graph[claim_id]
        self.log_audit("VERIFY_CLAIM", f"Verified claim: {claim_id}")
        return claim["confidence"] >= 0.7

    def detect_contradictions(self) -> List[str]:
        contradictions = []
        claims = list(self.claim_graph.values())

        for i in range(len(claims)):
            for j in range(i + 1, len(claims)):
                if claims[i]["claim"].lower() == claims[j]["claim"].lower():
                    if claims[i]["confidence"] != claims[j]["confidence"]:
                        contradictions.append(
                            f"Contradiction between claims with different confidence scores"
                        )

        if contradictions:
            self.log_audit("DETECT_CONTRADICTIONS", f"Found {len(contradictions)} contradictions")

        return contradictions

    def generate_audit_log(self) -> str:
        return "\n".join(
            [
                f"[{log['timestamp']}] {log['action']} ({log['agent']}): {log['details']}"
                for log in self.audit_log
            ]
        )

    def log_audit(self, action: str, details: str) -> None:
        self.audit_log.append(
            {
                "action": action,
                "timestamp": datetime.utcnow().isoformat(),
                "agent": "Knight_Truth",
                "details": details,
            }
        )

    def get_claim_graph(self) -> Dict[str, Dict]:
        return self.claim_graph

    def get_audit_log(self) -> List[Dict]:
        return self.audit_log
