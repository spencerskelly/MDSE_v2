# Windows provider packaging evaluation — 2026-12-08

Status: proposed engineering direction; no shipped native binary, no governing decision or release approval. Source pin 60970e00b8bc7113aa16f7772535709ea772d69c. See [provider design](WINDOWS_DURABILITY_PROVIDER.md), [native route overlay](../testing/acceptance/windows-durability-routes.json), [deployment](TOOLSET_DEPLOYMENT.md).

## Selection criteria

The provider must serve the synchronous Core evidence store and CLI hosts, and asynchronous desktop plugin hosts with the same validation and error semantics. Browser importer must never load native code or acquire managed-write authority. Retain existing Markdown/SysML authority, transaction schema, approval requirements and supported local filesystem checks. No on-user-machine compilation, shell-dependent normal operation, elevated privileges, separate model database, or unverified binary loading.

| Approach | Runtime and build | Operational cost | Disposition |
| --- | --- | --- | --- |
| Current C#/PowerShell experiment | Proven native calls; runtime compilation | High process/startup cost and PowerShell dependency | Reference experiment only |
| Standalone native executable | Separate process, independent of Node ABI | Spawn or RPC overhead, authenticated process path/protocol and response binding | Fallback if addon cannot load in actual hosts |
| Native Node-API addon | In-process native calls, stable C Node-API surface, explicit runtime/architecture support | Build/sign native artifacts and verify actual Electron compatibility | Preferred isolated packaging spike |
| Persistent local service | Shared process and richer transaction orchestration | Install, update, restart, IPC authorization and service lifecycle | Alternative only if narrower provider insufficient |

Node-API ABI stability does not extend to arbitrary V8/Node C++ APIs or external libraries. Electron on Windows needs correct native delay-load configuration; verify rather than assume the same binary works across both runtimes. References: [Node 22 Node-API](https://nodejs.org/download/release/latest-jod/docs/api/n-api.html), [Electron native modules](https://www.electronjs.org/docs/latest/tutorial/using-native-node-modules/), [Electron Windows ARM](https://www.electronjs.org/docs/latest/tutorial/windows-arm/).

## Proposed packaged artifact

A Windows-only prebuilt .node module with a deliberately narrow API, using C Node-API and Win32 calls. Build in pinned Windows CI, not at installation. First support x64 Node 22 and the actual supported Obsidian Electron host (record process.versions and process.arch privately; do not assume a specific Obsidian version). ARM64 is not supported until separately built and tested. No native module loaded in browser or mobile. Keep addon outside JS bundles; existing bootstrap, vault toolset release lock and controlled offline deployment need explicit review before adding native assets. Prefer a trusted local installation location rather than executing arbitrary binaries from an engineering vault or Git working tree. No self-updater and no elevated installer in the experiment.

Manifest proposal: provider contract version; platform/arch; minimum Node-API level; supported host/runtime evidence; build source SHA, toolchain and dependency pins; binary size and SHA-256; approved release identity and signing/provenance. Before native load, validate trusted installation location, exact filename, no reparse/alias, file identity, binary digest and approved manifest independently. A hash stored beside an untrusted binary is not authentication. Trust root and publisher/release authority remain separate unresolved qualification requirements. A JS path/hash check alone cannot eliminate verify/load races; trusted installation permissions and identity strategy must be reviewed. Missing, mismatched, unsupported or failed load => explicit hold and read-only diagnostics, never fall back to a weaker write path.

## Minimum packaging spike (synthetic only)

1. Build a minimal Node-API native module in isolated CI with no user-supplied paths or write capability. Report contract version, compiled architecture and native API capability on internally created synthetic fixtures. Verify pinned source and produced binary digest, no dependencies on V8 internals; keep Electron delay-load hook enabled.
2. Load the exact artifact in Node 22; then use an explicitly pinned test Electron runtime and actual private Obsidian desktop. Test wrong version, wrong architecture, missing binary, altered bytes, unavailable native capability. No network download during plugin startup. Capture load time and repeated directory-flush timing on synthetic storage; compare with executable alternative if needed.
3. Port or share the tested Win32 identity and directory-flush semantics in a native implementation only after load evidence. Run equivalent 14 identity cases, six interruption boundaries and actual Core recovery-format tests. The current C# prototype is reference code, not a production library.
4. Define host injection and sync/async API ownership, lease and target persistence behavior, full route inventory, trust and update integration. Qualify standard-user, actual supported storage, power interruption and recovery. Rebuild and synchronize artifacts only when production source actually changes.

No package dependency, application source, runtime version, or release lock changed by this proposal. Standard-user desktop testing, lineage, actual production transaction writes and all acceptance gates remain open. The preferred addon is a reversible investigation decision, not authorization to distribute or merge.
