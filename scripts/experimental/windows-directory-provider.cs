// Synthetic-only Win32 provider experiment. No public arbitrary-path API,
// no vault access, no elevation and no claim of power-loss durability.
using System;
using System.IO;
using System.Linq;
using System.Collections.Generic;
using System.ComponentModel;
using System.Runtime.InteropServices;
using System.Security.Principal;
using System.Text;
using Microsoft.Win32.SafeHandles;

public static class MdseSyntheticDirectoryProvider {
    const uint ReadAttributes = 0x80, GenericWrite = 0x40000000;
    const uint DirectoryAttribute = 0x10, ReparseAttribute = 0x400;
    const uint BackupSemantics = 0x02000000, OpenReparsePoint = 0x00200000;
    const uint WriteThrough = 0x80000000;
    [StructLayout(LayoutKind.Sequential)]
    struct FileIdInfo { public ulong Volume, Low, High; }
    [StructLayout(LayoutKind.Sequential)]
    struct AttributeTagInfo { public uint Attributes, ReparseTag; }
    [DllImport("kernel32.dll", CharSet=CharSet.Unicode, ExactSpelling=true, SetLastError=true)]
    static extern SafeFileHandle CreateFileW(string path, uint access, uint share,
        IntPtr security, uint disposition, uint flags, IntPtr template);
    [DllImport("kernel32.dll", CharSet=CharSet.Unicode, ExactSpelling=true, SetLastError=true)]
    static extern bool CreateDirectoryW(string path, IntPtr security);
    [DllImport("kernel32.dll", SetLastError=true, EntryPoint="GetFileInformationByHandleEx")]
    static extern bool GetId(SafeFileHandle h, int cls, out FileIdInfo info, uint size);
    [DllImport("kernel32.dll", SetLastError=true, EntryPoint="GetFileInformationByHandleEx")]
    static extern bool GetAttributes(SafeFileHandle h, int cls, out AttributeTagInfo info, uint size);
    [DllImport("kernel32.dll", CharSet=CharSet.Unicode, ExactSpelling=true, SetLastError=true)]
    static extern uint GetFinalPathNameByHandleW(SafeFileHandle h, StringBuilder path, uint size, uint flags);
    [DllImport("kernel32.dll", SetLastError=true)]
    static extern bool FlushFileBuffers(SafeFileHandle h);

    static void Require(bool ok, string reason) { if (!ok) throw new InvalidOperationException(reason); }
    static Exception Native(string operation) { return new Win32Exception(Marshal.GetLastWin32Error(), operation); }
    static void CheckAncestors(string path) {
        for (DirectoryInfo d = new DirectoryInfo(path); d != null; d = d.Parent) {
            var attrs = File.GetAttributes(d.FullName);
            Require((attrs & FileAttributes.Directory) != 0 &&
                    (attrs & FileAttributes.ReparsePoint) == 0, "unsafe ancestor");
        }
    }
    static SafeFileHandle OpenDirectory(string path, bool write) {
        // Share read/write only: hold the directory against ordinary delete/rename
        // while observing identity and flushing. This is not external-writer CAS.
        var h = CreateFileW(path, ReadAttributes | (write ? GenericWrite : 0u), 3,
            IntPtr.Zero, 3, BackupSemantics | OpenReparsePoint | (write ? WriteThrough : 0u), IntPtr.Zero);
        if (h.IsInvalid) { var e = Native("open directory"); h.Dispose(); throw e; }
        try {
            AttributeTagInfo attr;
            if (!GetAttributes(h, 9, out attr, (uint)Marshal.SizeOf<AttributeTagInfo>()))
                throw Native("attribute query");
            Require((attr.Attributes & DirectoryAttribute) != 0 &&
                    (attr.Attributes & ReparseAttribute) == 0, "not an ordinary directory");
            return h;
        } catch { h.Dispose(); throw; }
    }
    static string FinalPath(SafeFileHandle h) {
        var b = new StringBuilder(32768);
        uint n = GetFinalPathNameByHandleW(h, b, (uint)b.Capacity, 0);
        if (n == 0) throw Native("final path");
        Require(n < b.Capacity, "final path too long");
        string value = b.ToString();
        Require(value.StartsWith(@"\\?\", StringComparison.Ordinal) &&
                !value.StartsWith(@"\\?\UNC\", StringComparison.OrdinalIgnoreCase), "not a local DOS path");
        return value.Substring(4);
    }
    static FileIdInfo Identity(SafeFileHandle h) {
        FileIdInfo id;
        if (!GetId(h, 18, out id, (uint)Marshal.SizeOf<FileIdInfo>())) throw Native("file identity");
        Require(id.Low != 0 || id.High != 0, "invalid file id");
        return id;
    }
    static bool Same(FileIdInfo a, FileIdInfo b) {
        return a.Volume == b.Volume && a.Low == b.Low && a.High == b.High;
    }
    static void CheckPath(SafeFileHandle h, string expected) {
        Require(String.Equals(FinalPath(h), expected, StringComparison.Ordinal), "canonical path mismatch");
    }
    static void CreateExclusive(string p) {
        if (!CreateDirectoryW(p, IntPtr.Zero)) throw Native("exclusive directory creation");
    }

    // Private fixture-bound provider, never a distributable desktop API.
    sealed class Provider {
        readonly string root;
        readonly FileIdInfo boundRoot;
        public Provider(string createdRoot) {
            CheckAncestors(createdRoot);
            using (var h = OpenDirectory(createdRoot, false)) {
                root = FinalPath(h);
                boundRoot = Identity(h);
            }
        }
        public FileIdInfo RootIdentity { get { return boundRoot; } }
        string Resolve(string relative) {
            if (relative == ".") return root;
            // One exact synthetic child only; no absolute, nested, ADS or traversal paths.
            Require(!String.IsNullOrEmpty(relative) && relative.Length <= 40 &&
                    relative.All(c => c >= 'a' && c <= 'z' || c >= 'A' && c <= 'Z' ||
                        c >= '0' && c <= '9' || c == '-'), "invalid relative path");
            Require(Directory.EnumerateFileSystemEntries(root).Any(p =>
                String.Equals(Path.GetFileName(p), relative, StringComparison.Ordinal)), "missing or aliased child");
            return Path.Combine(root, relative);
        }
        SafeFileHandle BoundRoot() {
            CheckAncestors(root);
            var h = OpenDirectory(root, false);
            try {
                CheckPath(h, root);
                Require(Same(Identity(h), boundRoot), "root identity changed");
                return h;
            } catch { h.Dispose(); throw; }
        }
        public FileIdInfo Observe(string relative) {
            using (var parent = BoundRoot()) {
                string p = Resolve(relative);
                using (var h = OpenDirectory(p, false)) {
                    CheckPath(h, p);
                    var id = Identity(h);
                    Require(id.Volume == boundRoot.Volume, "different volume");
                    return id;
                }
            }
        }
        public void Flush(string relative, FileIdInfo expectedRoot, FileIdInfo expected) {
            Require(Same(expectedRoot, boundRoot), "wrong root binding");
            using (var parent = BoundRoot()) {
                string p = Resolve(relative);
                using (var h = OpenDirectory(p, true)) {
                    CheckPath(h, p);
                    var id = Identity(h);
                    Require(id.Volume == boundRoot.Volume && Same(id, expected), "directory identity changed");
                    if (!FlushFileBuffers(h)) throw Native("directory flush");
                    // Reopen while original handles remain held. Do not acknowledge
                    // a successful native flush on a different or unbound object.
                    using (var live = OpenDirectory(Resolve(relative), false)) {
                        CheckPath(live, p);
                        Require(Same(Identity(live), expected) && Same(Identity(h), expected), "post-flush identity changed");
                    }
                    CheckPath(parent, root);
                    Require(Same(Identity(parent), boundRoot), "post-flush root changed");
                }
            }
        }
    }
    static void FlushBound(Provider provider, string relative, FileIdInfo root, FileIdInfo target) {
        Require(provider != null, "provider unavailable");
        provider.Flush(relative, root, target);
    }
    static void Reject(List<string> results, string name, Action action, string reason) {
        try { action(); }
        catch (InvalidOperationException e) {
            Require(e.Message == reason, name + " wrong refusal: " + e.Message);
            results.Add(name + ": refused");
            return;
        }
        throw new Exception(name + " unexpectedly succeeded");
    }
    public static string[] Run() {
        string temp = Path.GetFullPath(Path.GetTempPath());
        CheckAncestors(temp);
        var drive = new DriveInfo(Path.GetPathRoot(temp));
        Require(drive.DriveType == DriveType.Fixed && drive.DriveFormat == "NTFS", "fixed NTFS required");
        string root = Path.Combine(temp, "mdse-provider-" + Guid.NewGuid().ToString("N"));
        string journal = Path.Combine(root, "journal"), other = Path.Combine(root, "other");
        string retained = Path.Combine(root, "retained"), alias = Path.Combine(root, "alias");
        string file = Path.Combine(root, "file");
        var results = new List<string>();
        CreateExclusive(root);
        try {
            CreateExclusive(journal); CreateExclusive(other);
            File.WriteAllText(file, "synthetic");
            var provider = new Provider(root);
            var rootId = provider.RootIdentity;
            var journalId = provider.Observe("journal");
            var otherId = provider.Observe("other");
            Require(!Same(journalId, otherId), "distinct fixture identity required");
            FlushBound(provider, ".", rootId, rootId);
            results.Add("root flush: passed");
            FlushBound(provider, "journal", rootId, journalId);
            results.Add("bound child flush: passed");
            Reject(results, "wrong root", () => FlushBound(provider, "journal", otherId, journalId), "wrong root binding");
            Reject(results, "wrong identity", () => FlushBound(provider, "journal", rootId, otherId), "directory identity changed");
            Reject(results, "missing", () => FlushBound(provider, "missing", rootId, journalId), "missing or aliased child");
            Reject(results, "case alias", () => FlushBound(provider, "Journal", rootId, journalId), "missing or aliased child");
            Reject(results, "traversal", () => FlushBound(provider, "..", rootId, journalId), "invalid relative path");
            Reject(results, "absolute", () => FlushBound(provider, journal, rootId, journalId), "invalid relative path");
            Reject(results, "file instead of directory", () => FlushBound(provider, "file", rootId, journalId), "not an ordinary directory");
            Reject(results, "missing provider", () => FlushBound(null, "journal", rootId, journalId), "provider unavailable");
            // Actual path substitution: original directory remains alive under
            // another name, making its identity distinct from the new directory.
            Directory.Move(journal, retained);
            CreateExclusive(journal);
            Reject(results, "replaced directory", () => FlushBound(provider, "journal", rootId, journalId), "directory identity changed");
            FlushBound(provider, "journal", rootId, provider.Observe("journal"));
            results.Add("fresh binding after explicit re-observation: passed");
            // Both ends of the symlink are disposable, inside the fixture.
            // Failure to create the fixture is a failed test, not a skipped pass.
            Directory.CreateSymbolicLink(alias, other);
            Reject(results, "reparse directory", () => FlushBound(provider, "alias", rootId, otherId), "not an ordinary directory");
            Require(File.ReadAllText(file) == "synthetic", "fixture file changed");
            Require(Directory.Exists(other), "symlink target lost");
            results.Add("source content retained: passed");
            return results.ToArray();
        } finally {
            // Only known synthetic entries, no recursive deletion.
            if (Directory.Exists(alias)) Directory.Delete(alias, false);
            if (File.Exists(file)) File.Delete(file);
            foreach (string d in new[]{journal, retained, other})
                if (Directory.Exists(d)) Directory.Delete(d, false);
            Directory.Delete(root, false);
        }
    }
}
