# U4U Mesh Public Architecture

## Scope

This document records the public-safe architectural scope of the U-for-Us Mesh repository. It is intentionally descriptive rather than a declaration that external services, grant programs, wallet systems, or production endpoints have been validated.

## Logical layers

| Layer | Responsibility | Current repository representation |
|---|---|---|
| Intent and routing | Receive an approved intent, identify the relevant domain, and route work to an agent or workflow. | `conductor/`, `src/ts/agents/Conductor.ts`, `src/py/conductor.py` |
| Domain agents | Provide bounded role definitions for truth review, defense, membership, funding, web, DAO, fabrication, and evolution. | `knights/`, `src/ts/agents/`, `src/py/` |
| Governance | Record proposals and voting-oriented structures for human review. | `governance/` |
| System modules | Hold modular identity, Peace Node, operating-mode, healing, prosperity, and related concepts. | `system/modules/` |
| Presentation | Provide a minimal interface layer for loading and presenting agent information. | `src/web/app/` |

## Operating constraints

The project should preserve human final approval, explicit scope boundaries, auditable changes, least-privilege access, and a zero-extraction ceiling for project operations. Agent output should be treated as proposed work until reviewed. External claims should be labeled as verified, unverified, or pending verification rather than silently promoted to fact.

## Future implementation boundary

A production bridge, persistent datastore, deployment manifest, or external connector configuration should be added only in a separately reviewed change. Such additions must use secret references rather than embedded credentials, include health and failure behavior, and document which actions require human confirmation. No financial transaction, grant submission, public posting, or destructive repository operation should be automated solely from these templates.
