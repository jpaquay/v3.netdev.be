# v3.netdev.be — Agentic Engineering & Workspace Guide (`Apps/v3.netdev.be`)

| Field | Value |
| :--- | :--- |
| **Module / Repository** | `Apps/v3.netdev.be` |
| **Operational Zone** | `Apps/` |
| **Git Author Identity** | `jpaquay+github@gmail.com` |
| **Primary GCP Region** | `europe-west1` (Belgium) · DR `europe-west4` (Netherlands) |
| **Preferred AI Models** | `Gemini Pro` (Reasoning/Orchestration) · `Gemini Flash` (Real-time Multimodal) |

---

## 1. Operational & Security Guardrails

1. **Zero Hardcoded Credentials**: Store all secrets in Google Cloud Secret Manager (`gcloud secrets`) or runtime environment variables; never commit `.env`, `*.pem`, or `*.key` artifacts.
2. **Non-Interactive CLI Execution**: Pass `--quiet` (`-q`) and explicit `--project` / `--region=europe-west1` flags to `gcloud`, and set `GH_PROMPT_DISABLED=1` for GitHub CLI commands.
3. **3-Tier Documentation Standard**:
   - Module overview & quickstart: [`README.md`](README.md)
   - Security policy & disclosure: [`SECURITY.md`](SECURITY.md)
