# 🌌 Aether Agentic Engineering Platform

**The Distributed Cognitive Substrate for Autonomous Cloud & Edge Engineering.**

[![EU Sovereign](https://img.shields.io/badge/EU%20Sovereign-europe--west1%20%2F%20europe--west4-4285F4?logo=googlecloud)](https://v3.netdev.be)
[![MCP Gateway](https://img.shields.io/badge/MCP%20Gateway-mcp.netdev.be%20%C2%B7%20v1.0.0-FFF205?labelColor=1E293B)](https://mcp.netdev.be/.well-known/oauth-protected-resource)
[![Model Fabric](https://img.shields.io/badge/Gemini%202026-Helium%20%C2%B7%20Neon%20%C2%B7%20Decision%202%20%C2%B7%20Live%201-FFD700?labelColor=0F172A)](#aether-visual-cockpit-and-model-fabric)
[![Zero-Trust Mesh](https://img.shields.io/badge/Zero--Trust-WireGuard%20Noise__IKpsk2%20%2B%20SPIFFE%20mTLS-1E293B)](#zero-trust-mesh-and-auto-db)
[![Supply Chain](https://img.shields.io/badge/Supply%20Chain-Tekton%20%C2%B7%20Kaniko%20%C2%B7%20Trivy%200.77.0%20HIGH%3D0-16A34A)](#supply-chain-and-delivery)
[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg)](./LICENSE.md)

<img src="./assets/img/aether_visual_overview.webp" alt="Aether Platform Visual Overview" width="1376" height="768" loading="eager" fetchpriority="high" decoding="sync" class="v3-hero-diagram">

Aether is an EU-sovereign, cloud-native Internal Developer Platform (IDP) and autonomous agent runtime built where Brussels craft meets hyperscale engineering. From chat and IDE coordinators through our **Cloud Run Streamable HTTP MCP Gateway (`mcp.netdev.be`)** and **Stateless OAuth 2.0 Scope Broker**, into the **Scion execution fabric**, **FarmTable DAG work spine**, **Wave 6 Aether Visual Cockpit**, and **hybrid ARM64/x86_64 edge K3s**, every step is declarative, attested, observable, and fail-closed by default.

---

## 🗺️ Quick Navigation

- 🏗️ **[Architecture Topology](#architecture-topology)** ← *End-to-end 4-layer cognitive substrate diagram (Mermaid)*
- 🧭 **[Three-Plane Architecture Blueprints](#three-plane-architecture)** ← *Macro, Control Plane & Data Plane visual plates + 3-Plane Coordination Studio*
- 🌐 **[Hub-and-Spoke MCP Gateway (`mcp.netdev.be`)](#hub-and-spoke-mcp-gateway)** ← *Contract `v1.0.0`, 5 tools, 3 targets, stateless OAuth 2.0 scope broker*
- 🌱 **[Scion Execution Fabric & FarmTable Work Spine](#scion-and-farmtable)** ← *PostgreSQL-backed hub, EU GCS, Cloud Logging & DAG orchestration*
- 🎛️ **[Aether Visual Cockpit (Wave 6) & 2026 Model Fabric](#aether-visual-cockpit-and-model-fabric)** ← *Services/SBOM, Multi-Cloud, `Cmd+K`, SSE duplex & zero-token routing*
- 📊 **[Core Feature Matrix](#core-feature-matrix)** ← *SLAs, security posture & runtime capabilities*
- 🔐 **[Zero-Trust Mesh & Auto-DB](#zero-trust-mesh-and-auto-db)** ← *WireGuard `Noise_IKpsk2`, DERP TLS 1.3, SPIFFE mTLS & single-writer WAL*
- 🚀 **[Supply Chain & Delivery Discipline](#supply-chain-and-delivery)** ← *GitOps + Tekton/Kaniko, Trivy `0.77.0` USB cache & SLSA Build Level 3*
- 🛡️ **[Security Policy](./SECURITY.md)** · 📄 **[License](./LICENSE.md)**

---

<a id="architecture-topology"></a>
## 🏗️ Technical Architecture Core

The diagram below captures the live **Aether Cognitive Substrate** spanning all four planes: interactive coordinators and the Wave 6 cockpit, the OAuth-brokered Streamable HTTP MCP Gateway at `mcp.netdev.be`, the Scion + FarmTable execution plane, and the hybrid Edge K3s + EU-sovereign Google Cloud substrate.

```mermaid
%%{init: {'theme': 'base', 'themeVariables': { 'primaryColor': '#FFF205', 'primaryTextColor': '#000000', 'primaryBorderColor': '#FFD700', 'lineColor': '#D4AF37', 'secondaryColor': '#FFE4B5', 'tertiaryColor': '#FFFACD'}}}%%
flowchart TD
    subgraph L1 ["Layer 1: Coordinators and Aether Visual Cockpit (Wave 6)"]
        CHAT["Gemini Custom Connector / Antigravity CLI / ADK Agents"]
        UI["Aether Visual Cockpit (React 19 · Cmd+K · Ops Glass · Services and SBOM · Multi-Cloud)"]
        ROUTER_AI["2026 Model Fabric (Decision 2 0-Token · Gemini 4 Helium and Neon · Live 1 SSE Duplex)"]
    end

    subgraph L2 ["Layer 2: Zero-Trust MCP Gateway and OAuth Scope Broker (mcp.netdev.be · europe-west1)"]
        OAUTH["Stateless OAuth 2.0 Scope Broker (Google OAuth + PKCE S256 -> mcp:read/enqueue/approve)"]
        MCP["Streamable HTTP MCP Gateway (5 Contract v1.0.0 Tools · Strict Allowlist · Firestore)"]
        BUS[("Shared Artifact Bus (Inbox · Per-Run Bundles · Cluster Exports)")]
    end

    subgraph L3 ["Layer 3: Scion Execution Fabric and FarmTable Work Spine"]
        FT["FarmTable DAG Work Spine (task_ready · critical_path · claim · close)"]
        SCION["Scion Hub (PostgreSQL · EU GCS · Cloud Logging · Least-Privilege SA Minting)"]
        SANDBOX["Isolated Execution Targets (GKE Autopilot ARM64 · gVisor runsc · Dedicated Target SAs)"]
    end

    subgraph L4 ["Layer 4: Hybrid Edge K3s, Supply Chain and WireGuard/SPIFFE Mesh"]
        PULL["Outbound K3s Pull-Worker (WireGuard / Pub/Sub Leases · Zero Inbound Ports · Local-Pin Guard)"]
        EDGE["Edge K3s Cluster (Control Plane · Builder · ARM64 Workers · Auto-DB WAL)"]
        SUPPLY["Hermetic GitOps and Supply Chain (ArgoCD · Tekton/Kaniko · Trivy 0.77.0 Daily USB Cache · HIGH=0)"]
        MESH["Zero-Trust Mesh (Tailscale WireGuard Noise_IKpsk2 · DERP TLS 1.3 · SPIFFE mTLS · Direct VPC Egress)"]
    end

    %% Layer 1 <-> Layer 2
    CHAT -- "OAuth 2.0 Auth Code + PKCE S256" --> OAUTH
    OAUTH -- "HMAC-SHA256 Scoped Bearer Token" --> MCP
    CHAT -- "Streamable HTTP JSON-RPC 2.0 (/mcp)" --> MCP
    UI <--> ROUTER_AI
    UI <-- "Hardened BFF Proxy + Shared SSE" --> MCP

    %% Layer 2 -> Layer 3 & 4
    MCP -- "HTTPS Dispatch (or Pub/Sub Fallback)" --> FT
    MCP -- "Artifacts and Health Digests" --> BUS
    FT <--> SCION
    SCION --> SANDBOX
    SANDBOX -- "Run Bundles and Logs" --> BUS

    %% Outbound-only Edge Pull & Hybrid Mesh
    PULL -- "Outbound Lease Poll / Heartbeat / Complete" --> MCP
    PULL <--> EDGE
    EDGE <--> MESH
    SUPPLY -- "Signed Immutable @sha256 Digests" --> EDGE
    MESH <--> GCP[("EU-Sovereign Google Cloud (europe-west1 Primary · europe-west4 DR)")]
    MCP -- "Direct VPC Egress (min=0 · max=5)" --> GCP

    %% NetDev Color Theme Classes
    classDef banana fill:#FFF205,stroke:#D4AF37,stroke-width:2px,color:#000000;
    classDef peel fill:#FFE135,stroke:#C2B280,stroke-width:2px,color:#000000;
    classDef soft fill:#FFFDD0,stroke:#EEDC82,stroke-width:1.5px,color:#000000;
    classDef steel fill:#1E293B,stroke:#334155,stroke-width:1px,color:#FFFFFF;

    class CHAT,UI,ROUTER_AI banana;
    class OAUTH,MCP,BUS peel;
    class FT,SCION,SANDBOX soft;
    class PULL,EDGE,SUPPLY,MESH,GCP steel;
```

---

<a id="three-plane-architecture"></a>
## 🧭 Three-Plane Architecture Blueprints

Visualized in three complementary public-safe blueprints spanning our Hybrid Edge K3s cluster, EU-sovereign cloud production (`europe-west1` / `europe-west4`), and isolated non-PII cloud burst sandboxes:

<details class="v3-section-disclosure">
<summary>Expand Three-Plane Visual Blueprints (01 Macro · 02 Control Plane · 03 Data Plane)</summary>
<div class="v3-section-disclosure-body" markdown="1">

### 01 — Macro Architecture
Four-layer view across the Hybrid Edge K3s cluster, EU-sovereign cloud production, and the isolated cloud burst plane joined over an outbound-only WireGuard / DERP TLS 1.3 bridge (`:443`).

<img src="./assets/img/01-macro-view.jpg" alt="01 — Macro Architecture" width="1344" height="756" loading="lazy" decoding="async" class="v3-plate-img">

### 02 — Control Plane
Chat and IDE coordinators authenticating via OAuth 2.0 + PKCE `S256` into `mcp.netdev.be`, policy-routing work into Scion Hub + PostgreSQL and the FarmTable DAG, with PR-gated GitOps and root-everywhere blast-radius guardrails.

<img src="./assets/img/02-control-plane.jpg" alt="02 — Control Plane" width="1344" height="756" loading="lazy" decoding="async" class="v3-plate-img">

### 03 — Data Plane
Signed immutable `@sha256` agent image built with Tekton/Kaniko & Cloud Build (`Trivy 0.77.0` `HIGH=0` + SLSA Build Level 3), running across dual execution lanes: cloud-first gVisor `agent-sandbox` pods (non-PII default) and outbound-only local-pinned edge pull-workers.

<img src="./assets/img/03-data-plane.jpg" alt="03 — Data Plane" width="1344" height="756" loading="lazy" decoding="async" class="v3-plate-img">

</div>
</details>

### 3-Plane Coordination Studio (Aether Visual Cockpit)

| Coordination Plane | Scope | Guardrail & Behavior |
| :--- | :--- | :--- |
| **Plane 1 · MCP Health** | Fleet, remote agent, and edge worker MCP endpoints | Live readiness probing with honest `fallback` source tagging when degraded |
| **Plane 2 · Agent Sessions** | Paired operator workstation ↔ control-plane agent sessions | One-click session handoff, streaming SSE duplex turns & instant barge-in interrupt |
| **Plane 3 · Git Parity & Approval Gate** | Multi-repo branch parity, config relays & human gates | Dry-run preview first; mutating relays & risk actions block on explicit approve/deny |

---

<a id="hub-and-spoke-mcp-gateway"></a>
## 🌐 Hub-and-Spoke Cloud Run MCP Gateway (`mcp.netdev.be`)

Single, OAuth 2.0–protected **Streamable HTTP MCP** gateway deployed in EU-sovereign Google Cloud Run (`europe-west1`, Gen2, scale-to-zero `min=0` / `max=5`, Direct VPC Egress, zero public `allUsers` IAM bindings, strict CAA `issuewild ";"`). It bridges chat coordinators (Gemini Custom Connectors, Antigravity CLI, and ADK agents) to **exactly 3 execution targets** without exposing raw `kubeconfig`, shell exec, or cluster-write primitives.

<details class="v3-section-disclosure">
<summary>Expand MCP Gateway Contract v1.0.0 (Targets, 5 Tools &amp; OAuth 2.0 Scope Broker)</summary>
<div class="v3-section-disclosure-body" markdown="1">

### Execution Targets (Contract `v1.0.0`)

| Target ID | Runtime | Dispatch & Reachability |
| :--- | :--- | :--- |
| `scion` | GKE Autopilot + FarmTable | `farmtable` HTTPS API (with Pub/Sub fallback) |
| `cloud-gke` | Isolated GKE Autopilot Sandbox | Pub/Sub enqueue + read-only health snapshots |
| `k3s-local` | Hybrid Edge K3s (ARM64 + x86_64) | Strictly **outbound pull** over WireGuard / Pub/Sub — **zero inbound ports** |

> *Scope discipline: ad-hoc prototyping sandboxes remain intentionally parked for `v1`.*

### Exact 5-Tool MCP Surface & Per-Tool OAuth Scopes

Every schema enforces `additionalProperties: false`, path-traversal rejection, redacted output summaries, structured error envelopes, and a strict allowlist of verified operator identities.

| Tool | Required Scope | Purpose |
| :--- | :--- | :--- |
| `enqueue_brief` | `mcp:enqueue` | Reference an approved inbox/run brief with idempotency key and local-pin guardrails |
| `list_runs` | `mcp:read` | Filter runs by target, status, and bounded limit (`1–50`, newest first) |
| `get_run_result` | `mcp:read` | Fetch run status, redacted summary, and shared artifact path/URL |
| `get_cluster_health` | `mcp:read` | Read-only snapshot (`live_readonly` probe or exported cluster health digest) |
| `resolve_gate` | `mcp:approve` | Explicit human `approve` / `reject` decision on `awaiting_gate` runs only (`CONFLICT` otherwise) |

### Stateless OAuth 2.0 Scope Broker

Standard Google OAuth issues identity scopes (`openid email profile`), not custom `mcp:*` scopes. Rather than relaxing tool-scope enforcement, Aether embeds a **zero-dependency, stateless OAuth 2.0 Scope Broker** directly inside the gateway:

- **Discovery**: RFC 9728 (`/.well-known/oauth-protected-resource`) and RFC 8414 (`/.well-known/oauth-authorization-server`) advertise `https://mcp.netdev.be/oauth/authorize` and `https://mcp.netdev.be/oauth/token`.
- **Flow**: `GET /oauth/authorize` validates the exact allowlisted redirect URI and forwards standard `openid email profile` scopes to Google OAuth → `GET /oauth/callback` verifies the Google token, email verification, and operator allowlist → `POST /oauth/token` validates **PKCE `S256`** and mints short-lived, **HMAC-SHA256–signed opaque envelopes** (`access_token` 1h, `refresh_token` 7d) carrying scoped `mcp:read`, `mcp:enqueue`, and `mcp:approve` permissions.
- **Scale-to-zero resilience**: No upstream Google tokens ever leave the server, no auth session database is required, and `OAUTH_ENFORCE_TOOL_SCOPES=true` remains enforced across every Cloud Run instance identically.

</div>
</details>

---

<a id="scion-and-farmtable"></a>
## 🌱 Scion Execution Fabric & FarmTable Work Spine

**Scion** and **FarmTable** turn high-level human briefs into verifiable, isolated, multi-agent execution pipelines:

- **Scion Hub**: Cut over to dedicated **PostgreSQL persistence** backed by **EU GCS artifact storage** and centralized **Cloud Logging** observability for durable run histories and auditability.
- **Least-Privilege Identity Minting**: Per-target Workload Identity and a hardened loopback metadata shim keep target service accounts strictly scoped — zero shared admin service accounts.
- **FarmTable DAG Work Spine**: Coordinates human operators, chat coordinators, and autonomous workers through one canonical task graph (`task_ready`, `task_critical_path`, `task_claim`, `task_update`, `task_close`) with empirical verification gates before closure.

---

<a id="aether-visual-cockpit-and-model-fabric"></a>
## 🎛️ Aether Visual Cockpit (Wave 6) & 2026 Model Fabric

<img src="./assets/img/aether_swarm_cockpit.webp" alt="Aether Swarm Cockpit" width="1376" height="768" loading="lazy" decoding="async" class="v3-plate-img">

Wave 6 elevated the React 19 visual cockpit into a streamlined, hardened operations console:

<details class="v3-section-disclosure">
<summary>Expand Cockpit Capabilities &amp; 2026 Multi-Model Routing Matrix</summary>
<div class="v3-section-disclosure-body" markdown="1">

- **Focused Views & Universal `Cmd+K`**: Separated **Active Services** and live **SBOM / Supply Chain** audit views, generalized **Multi-Cloud Projects** visibility, Unified Operations Glass, CyberOps telemetry, and a universal `Cmd+K` command palette across routes and actions.
- **Hardened BFF & Authentic Telemetry**: Proxy path-traversal and CSRF protections, a shared **SSE broadcaster** across operator tabs, authentic Prometheus `/metrics`, strict operator authorization gates, and explicit `fallback` source tagging whenever live upstream metrics are unavailable.
- **Lean & Verified Codebase**: Pruned retired overlays, eliminated dead UI components, achieved **404/404 passing frontend unit tests across 51 Jest suites**, green `tsc --noEmit`, green Go orchestrator tests, and **`0` HIGH/CRITICAL IaC findings** on `trivy config`.

### 2026 Verified Multi-Model Routing Matrix

| Lane | Model | Role & Transport |
| :--- | :--- | :--- |
| **Zero-Token Router** | `gemini-decision-2` | Intent classification (`triage` / `plan` / `execute` / `escalate`) with `0` output tokens + deterministic fallback |
| **SSE Duplex Live** | `gemini-live-1` (`gemini-live-duplex-1`) | Real-time bidirectional SSE dialogue & optional voice with instant **barge-in interrupt** |
| **Fast Default** | `gemini-4-helium` | Daily SRE chat, triage, and token-lean delegated workers |
| **Deep Reasoning** | `gemini-4-neon` | Architecture synthesis, multi-repo planning, security gates, and deep RCA |

</div>
</details>

---

<a id="core-feature-matrix"></a>
## 📊 Core Feature Matrix

| Capability | Stack | Key Guarantee / SLA |
| :--- | :--- | :--- |
| **Cloud Run MCP Gateway** | Streamable HTTP · FastAPI · Firestore | Contract `v1.0.0` · 5 tools · 3 targets · `min=0` / `max=5` EU-sovereign serverless |
| **OAuth 2.0 Scope Broker** | PKCE `S256` · HMAC-SHA256 Envelopes | Translates Google OAuth → `mcp:{read,enqueue,approve}` with strict allowlist |
| **Scion & FarmTable Spine** | PostgreSQL · EU GCS · Cloud Logging · DAG | Durable single-source-of-truth work spine & least-privilege SA minting |
| **Aether Visual Cockpit** | React 19 · TypeScript · `Cmd+K` · SSE | Wave 6 · 51/51 suites (404/404 tests) · separated Services/SBOM & Multi-Cloud |
| **2026 Model Routing** | Decision 2 · Live 1 · Helium · Neon | `0`-token triage routing · full-duplex barge-in · zero legacy `2.x` dependencies |
| **Supply Chain & CVE Hygiene** | ArgoCD · Tekton · Kaniko · Trivy `0.77.0` | Digest-pinned scanners · daily persistent USB DB cache · `HIGH=0` / `CRITICAL=0` · SLSA Build Level 3 |
| **Zero-Trust Overlay Mesh** | WireGuard `Noise_IKpsk2` · DERP · SPIFFE | Cryptokey routing · zero-knowledge TLS 1.3 relays · Layer-7 X.509 mTLS |
| **Auto-DB & Live Migration** | Single-Writer WAL · MagicDNS · CRIU | Split-brain-free write forwarding · `<1ms` local reads · **28.4ms** state teleport |
| **EU Sovereign Cloud HA** | Google Cloud (`europe-west1` / `europe-west4`) | Primary Belgium / DR Netherlands · Direct VPC Egress · strict CAA (`issuewild ";"`) |

---

<a id="zero-trust-mesh-and-auto-db"></a>
## 🔐 Zero-Trust Mesh (`Noise_IKpsk2`) & Auto-DB Architecture

<img src="./assets/img/aether_cognitive_substrate.webp" alt="Aether Cognitive Substrate" width="1376" height="768" loading="lazy" decoding="async" class="v3-plate-img">

Aether unifies on-premises ARM64/x86_64 edge K3s hardware with EU-sovereign Google Cloud through a hardened zero-trust overlay and single-writer persistence architecture:

<details class="v3-section-disclosure">
<summary>Expand WireGuard Noise_IKpsk2, SPIFFE mTLS &amp; Auto-DB WAL Details</summary>
<div class="v3-section-disclosure-body" markdown="1">

### 1. WireGuard Cryptographic Protocol (`Noise_IKpsk2` & Cryptokey Routing)
- **Handshake & Primitives**: Formal `Noise_IKpsk2` framework combining **Curve25519** ECDH key agreement, **ChaCha20-Poly1305** AEAD encryption, **BLAKE2s** hashing, and **SipHash24** hashtable indexing.
- **Cryptokey Routing**: Every peer's Curve25519 public key is cryptographically bound to its authorized `AllowedIPs`. Packets whose source IP does not match the sender's authenticated public key are dropped immediately at the network layer.
- **Zero-Knowledge DERP Encapsulation**: Across serverless egress boundaries that block inbound UDP, MagicSock encapsulates encrypted WireGuard frames inside persistent regional European **DERP TLS 1.3/HTTPS** streams (`TCP/443`). DERP relays only ever observe ciphertext.
- **Defense-in-Depth SPIFFE mTLS**: On top of Layer-3 WireGuard tunnels, workloads enforce Layer-7 **SPIFFE/SPIRE X.509 SVID mTLS** mutual authentication, and edge-to-cloud subnet routers restore ephemeral machine identity strictly into root-only in-memory `tmpfs` (`chmod 0600`).

### 2. Auto-DB: Single-Writer WAL & Split-Brain Prevention
- **Authoritative Single-Writer Master**: Eliminates fragile multi-master WAN consensus by anchoring authoritative Write-Ahead Log (WAL) mutations on the edge control plane node backed by NVMe cache and redundant NAS archives.
- **MagicDNS Write Forwarding & CDC Read Hydration**: Burst cloud runtimes automatically discover the active writer over Tailscale MagicDNS and forward mutations over the encrypted tunnel, while edge workers and read caches hydrate asynchronously via CDC streams and **CRIU** memory page deltas (`28.4ms` live state teleport, zero split-brain surface).

</div>
</details>

---

<a id="supply-chain-and-delivery"></a>
## 🚀 Hermetic Supply Chain & Delivery Discipline

Container builds run exclusively through declarative, GitOps-tracked **Tekton + Kaniko** pipelines (and SLSA-hardened EU Cloud Build pipelines for serverless edge gateways) — no ad-hoc workstation container builds:

`Git Push` → `ArgoCD Sync` → `Tekton + Kaniko Build` → `Trivy 0.77.0 Scan (Persistent USB DB Cache, HIGH=0 / CRITICAL=0)` → `Immutable @sha256 Digest + SLSA Build Level 3 Attestation` → `Rolling Update` *(conceptual SLSA L4 autonomous supply-chain sandbox lives in [/net/dev Garage](https://web3.netdev.be/garage/#simulators))*

- **Pinned Scanners & Fresh Advisories**: All Tekton and Cloud Build Trivy scanners are pinned to the immutable **`0.77.0` digest** backed by a persistent USB DB cache refreshed automatically by a daily `trivy-db-refresh` `CronJob`.
- **Zero-Wildcard DNS & EU Residency**: Public domains enforce strict CAA (`issuewild ";"`, authorized issuers only), EU-only data residency (`europe-west1` / `europe-west4`), and Secret Manager–only credential injection.

### Typical Verification Loop
```bash
# Frontend cockpit: type-check, lint, unit tests (51 suites / 404 tests) & build
cd frontend && npm run lint && npm test

# Infrastructure & IaC security gate (zero HIGH/CRITICAL findings)
trivy config --severity HIGH,CRITICAL infrastructure/k8s

# Live MCP Gateway discovery checks (Contract v1.0.0)
curl -sS https://mcp.netdev.be/ready
curl -sS https://mcp.netdev.be/.well-known/oauth-authorization-server
```

---

## 🤝 Contributing — Web3 Agentic Team, Schaerbeek

Aether is built in **Schaerbeek, Brussels** with an engineering-first culture anchored in **declarative state**, **zero-trust boundaries**, **EU digital sovereignty**, and **honest, verifiable telemetry**.

- Report vulnerabilities privately via **[SECURITY.md](./SECURITY.md)**.
- Released under **[CC BY-NC-SA 4.0](./LICENSE.md)** by Jerome CG Paquay (`@jpaquay`) & the **Web3 Agentic Team at NetDev**.

<!-- BEGIN_FOOTER -->
---
*Built with ❤️ by the Agentic Platform Team at ⚡[web3.netdev.be](https://web3.netdev.be/)⚡*
<!-- END_FOOTER -->
