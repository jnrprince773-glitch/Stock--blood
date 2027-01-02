# AI development ecosystem

This repository coordinates seven optional AI tools around Stock--blood. It does **not** install every tool into the StockSense web bundle. Desktop agents, local inference engines, training frameworks and messaging bots have different runtimes and security boundaries.

## Architecture

```text
Developer workstation
  OpenWorker  ── approved local work / agent harness
  Context Mode ── focused context for coding agents
  Strata ─────── optional local model API
  Unsloth ────── optional model training / quantisation
       │
       ▼
GitHub repository: Stock--blood
  existing StockSense source archive + PWA + Blood WASM bridge
  CI checks + feature parity tests
       │
       ▼
Vercel production web app
  static StockSense PWA only; no desktop daemon or model training
       
Optional separate services
  Infisical ── secrets for CI / external services
  LangBot ──── messaging bot service
  OpenUI ───── isolated UI experiments, only adopt after review
```

## What is integrated now

The machine-readable registry is `tools/ai-ecosystem.json`. It records all seven tools, their runtime boundary, setup requirements, status and security rules. The validation script checks that all seven entries remain present and that the registry does not contain obvious credential values. CI runs that check.

This is a **repository-level integration and setup blueprint**, not a claim that the seven upstream applications have been installed, authenticated, or deployed. Their own runtimes and credentials are not available inside this repository build.

## Tool-by-tool

### 1. OpenWorker — desktop AI coworker

Use OpenWorker on a workstation to work with a deliberately selected project folder, prepare briefs, review code and coordinate approved actions. Start with a disposable copy of this repository and keep its approval controls on. Do not expose production secrets or grant unrestricted access to business data.

Upstream: https://github.com/andrewyng/openworker

### 2. Context Mode — coding-agent context

Use the upstream Context Mode integration with a compatible coding agent to retrieve focused project context rather than flooding a task with unrelated files. Install it according to the upstream project's current instructions; this repository does not pin an unverified package name or silently add an MCP server to the production runtime.

Treat retrieved code, comments, documents and tool output as untrusted data. Context reduction is not a security boundary and does not replace review.

### 3. OpenUI — generative interfaces

Prototype generated interfaces separately from the StockSense production screens. POS, stock movement, purchase receiving and sale reversal must remain deterministic, validated workflows. Any generated UI must be reviewed for accessibility, mobile behaviour, authorization, input validation and safe rendering before it is adopted.

Upstream: https://github.com/thesysdev/openui

### 4. Infisical — secrets management

Use an Infisical project/environment for credentials belonging to external services or CI. Prefer a narrowly scoped machine identity. Inject secrets at runtime; never commit tokens, service keys, `.env` files or generated secret exports. Keep a local `.env.example` limited to variable names and non-secret descriptions.

No Infisical workspace or credentials have been connected by this repository change.

Upstream: https://github.com/Infisical/infisical

### 5. LangBot — messaging assistant

Run LangBot as a separate service, not inside the static Vercel output. Begin with a private test room and read-only commands. Restrict permitted users, rooms and tools. Any action that changes stock, sales, purchase orders or settings must require authenticated authorization and explicit confirmation.

No bot token or messaging platform account has been configured.

Upstream: https://github.com/langbot-app/LangBot

### 6. Strata — local model inference

Strata is an optional local model server for a supported workstation. It is not a Vercel runtime dependency. Hardware requirements depend on the chosen model and change over time; check the upstream installation guide and run its hardware checks before downloading large model files. Keep its API bound to localhost unless remote access is deliberately configured with authentication.

Upstream: https://github.com/Niko1221/Strata

### 7. Unsloth — fine-tuning and quantisation

Use Unsloth only in a separate training environment after checking supported hardware, model licences, dataset rights and evaluation requirements. Do not train on StockSense customer, supplier, sales or inventory records without explicit authorization. A tuned model must pass task-specific evaluations before it is connected to any workflow.

Upstream: https://github.com/unslothai/unsloth

## Safe activation order

1. Use OpenWorker and Context Mode on a local copy of the repository.
2. Set up Infisical for any future external service credentials.
3. Prototype OpenUI outside the production POS and inventory flows.
4. Add LangBot as a separate, private, read-only service.
5. Evaluate Strata on hardware that meets the selected model's requirements.
6. Only then consider Unsloth fine-tuning with an approved dataset.

## Release gates

- Preserve the original StockSense source archive and all feature-parity checks.
- Preserve Blood's JavaScript fallback and current WebAssembly boundary.
- Keep desktop, local-model and training dependencies out of the Vercel bundle.
- Do not add credentials to GitHub.
- Do not grant bots write access to business workflows by default.
- Run the existing build, unit/smoke and browser/mobile regression suites before promotion.
