# Proposed shared directory durability provider

Status: investigation contract only; not governed authority, implementation, or approval. Reviewed head 93bf17197de57398b946e9c9ba1b9828c2683e38. Related [Windows durability evidence](WINDOWS_DURABILITY_REVIEW.md), [application mutation route inventory](../testing/acceptance/application-write-paths.json), [targeted Windows route overlay](../testing/acceptance/windows-durability-routes.json). The latter supplements rather than replaces the existing application-route inventory.

## Goal and non-goals

Preserve Markdown and SysML v2 authority, existing retained evidence format, transaction semantics, cooperative lease, approval boundaries and generated tool distribution. Address Windows directory handle compatibility once, not separately in every workflow. No new model database, no live vault mutation in experimental tests, no automatic production Git changes. A flush result is not proof of power-loss persistence, an exclusive operation is not an atomic compare-and-swap against arbitrary writers, and a provider is not an authority check.

## Proposed logical contract

One trusted desktop provider per host, resolved explicitly before a managed mutation. Core remains platform-neutral; browser bundles must not import a native module. Inject provider through the desktop host boundary. The synchronous path is required by existing core stores and CLI callers; asynchronous Workbench callers use the same semantics and provider identity. Do not block the Electron UI with repeated process launch; measure first, then choose packaging (small native addon or local helper/service) with signed/pinned artifacts and compatible Electron/Node ABI.

Illustrative TypeScript (not a new API in the current runtime):

~~~ts
type DirectoryIdentity = { volume: string; fileId: string };
type DirectoryBinding = {
  canonicalRoot: string;
  rootIdentity: DirectoryIdentity;
  relativeDirectory: string; // existing directory, validated within bound root
  expectedIdentity: DirectoryIdentity;
};
type FlushEvidence = {
  providerVersion: string;
  providerArtifactHash: string;
  observedIdentity: DirectoryIdentity;
  nativeResult: 0;
  operation: "directory-flush";
};
interface DirectoryDurabilityProvider {
  // Read-only capability identification; not permission to write.
  identity(): { platform: string; version: string; artifactHash: string };
  // Returns only after actual successful native flush and identity checks.
  flushDirectory(binding: DirectoryBinding): FlushEvidence;
}
~~~

The host supplies a trusted canonical root and expected identity; the provider verifies identity using an opened directory handle, rejects reparse paths and aliases, checks same volume and root containment, and checks the live path identity again after flush. The illustrative contract must be reviewed against native file ID/volume representation, ACLs, path race constraints and supported storage. No arbitrary paths, shell command interpolation, user-controlled helper executable, implicit provider fallback, or elevation. Reject unsupported network/removable/sync-backed storage until independently qualified; fixed NTFS alone does not establish suitability. Helper authentication/artifact pin, configuration, supported root enrollment and approval are separate from the call result. Keep the existing error boundary: unavailable, mismatched identity, nonzero error or uncertainty means hold. No silent retry as legacy. On post-mutation failure preserve the retained intent and inspect exact states.

## Required integration sequencing

1. Build a synthetic-only provider and test stable directory identity, write-capable handle flush, missing path, reparse/alias and unavailable provider refusal. Native file flush and write-through replacement remain distinct primitives; do not silently introduce a replacement algorithm as part of directory support.
2. Confirm non-admin full workflow on a standard-user local NTFS desktop. Restricted-token flush is positive capability evidence but not a complete user test. Record elevated and non-elevated results separately.
3. Qualify process interruption at prepare, target write, parent flush, and receipt; verify source bytes, retained original evidence and no misleading success. VM abrupt interruption is separate from process termination.
4. Integrate the shared boundary and all direct bypasses listed in the route overlay together. Validate the lease directory-entry gap separately. Retain current refusal until full provider integration, trust checks and route-specific target write guarantees are established. Obsidian adapter readback is not native target durability.
5. Rebuild and synchronize distributed artifacts, bump versions for shipped changes and update existing acceptance route inventory and documentation. Verify native Windows/macOS, browser hold, importer, Workbench, Testbench, enrollment/deployment and private stage tests. All AC gates remain pending.

## Exit evidence

A provider returning success is insufficient. Require exact artifact hash, runtime/OS/filesystem/user context, expected/observed directory identity, native result and tests for missing/changed identity, locked target, unsupported storage, stale baseline, overlapping writer, missing/corrupt retained evidence, and recovery after process and machine interruption. Actual source mutations require independent authority; synthetic probe may never authorize production writes. This is a proposed interface; no user approval of new packaging or architecture is inferred.

## Increment 10 — isolated provider prototype

The [C# prototype](../scripts/experimental/windows-directory-provider.cs) and [PowerShell test runner](../scripts/experimental/windows-directory-provider.test.ps1) exercise the provider contract using a private, one-child-deep synthetic fixture under the OS temporary directory. No public arbitrary-path method or vault argument. PowerShell compiles the source in-process for the experiment; this is not a packaged native addon/service. It records the source SHA-256 (not a signed binary hash), OS/runtime/admin context, exact case results and explicit non-qualification flags.

Native FILE_ID_INFO (volume serial plus 128-bit file ID), FileAttributeTagInfo and normalized final paths bind the root and target. Ordinary directory handles are held without delete sharing across identity/flush/reopen checks; directory flush uses GENERIC_WRITE and WRITE_THROUGH. Before and after observations must agree with the supplied binding. No fallback, no authorization, no claim of adversarial race exclusion. Root ancestry, exact child spelling and local fixed NTFS are checked. Synthetic tests require root and child flush, wrong root and target refusal, missing/aliased/traversal/absolute/file/reparse paths refused, unavailable provider refused, actual directory substitution refused, explicit fresh binding accepted and unchanged file content. Symbolic-link fixture creation is required, not skipped. This does not demonstrate full production path containment, supported storage enrollment, trusted binary loading, runtime ABI, non-admin full workflow or crash durability.

The prototype is wired into the Windows CI job before the production-path suite. At the time of commit no Windows execution or compilation of this new code has been observed. Preserve existing production gates and all 26 pending acceptance items. Next: verify native results, fix any prototype failure, then test interrupted transaction boundaries using the bounded provider.
