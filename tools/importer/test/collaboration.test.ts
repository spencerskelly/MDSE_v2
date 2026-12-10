import test from "node:test";
import assert from "node:assert/strict";
test("a new vault records its collaboration mode; an existing marker gains or changes the line (D-0196)", async () => {
  const { withCollaboration, initVaultFiles } = await import("../src/run.ts");
  const base = { ".vault.yaml": "# id\nvault_uid: UNINITIALIZED\nvault_name: UNINITIALIZED\nauthor: UNINITIALIZED\nmdse_release: x\n" };
  const f = initVaultFiles(base, { runDate: "2026-12-10T08:00:00", vaultName: "V", code: "patexample", release: "1", collaboration: "sharepoint" }).find((x) => x.path === ".vault.yaml")!;
  assert.match(f.content, /^vault_name: V\ncollaboration: sharepoint$/m);
  assert.equal(withCollaboration("vault_uid: x\ncollaboration: git\n", "sharepoint"), "vault_uid: x\ncollaboration: sharepoint\n");
  assert.equal(withCollaboration("vault_uid: x\n", "git"), "vault_uid: x\ncollaboration: git\n");
});
