# SÉLVANI — Environment Audit

**Phase:** 00  
**Audit date:** 2026-12-03  
**Auditor:** Glyph Cluster (active agent in this workspace)

## 1. Workspace & OS

| Item | Value | Status |
|---|---|---|
| Operating system | Windows (MINGW64_NT-10.0-26300, x86_64) | PASS |
| Shell | bash / Git Bash (POSIX syntax on Windows) | PASS |
| Current working directory | `D:\Coretix Projects\SELVANI` (`/d/Coretix Projects/SELVANI`) | PASS |
| VS Code workspace match | `workspaceStorage/86e10dbdc5b5795cf7914fdc20d7def7/workspace.json` → `file:///d%3A/Coretix%20Projects/SELVANI` | PASS |
| VS Code version | 1.148.0 (commit 661626d0e72f97806550790a98fb87116c9db825, x64) | PASS |
| Project root empty on entry | Yes (only `.` and `..`) | PASS |
| Git repository in cwd | No (not a git repo) | PENDING (init only on approval) |

## 2. Toolchain

| Tool | Version | Status |
|---|---|---|
| Node.js | v24.19.0 | PASS |
| npm | 11.17.0 | PASS |
| Git | 2.56.1.windows.1 | PASS |
| Git global identity | `joeannrajesh` / `joeannrajesh04@gmail.com` | PASS (reported, not secret) |
| Python | 3.13.15 (used for audit/migration scripts only) | PASS |
| rsync | Not available (used `cp`/`shutil`) | N/A |

## 3. Disk Space

| Filesystem | Size | Used | Available | Use% | Status |
|---|---|---|---|---|---|
| D: | 282G | 66G | 217G | 24% | PASS |

## 4. Existing Project Files

- No pre-existing files in `D:\Coretix Projects\SELVANI` on entry.
- No `.agents/`, `docs/`, or `AGENTS.md` on entry; created only during Phase 00 with approval.
- No `node_modules`, lockfiles, or application code on entry.

## 5. Skill Source Discovery

Multiple candidate skill sources were discovered (see `docs/SKILLS_INVENTORY.md` and `docs/SKILLS_MIGRATION_MANIFEST.json`). Only the user-authorized source was migrated:

- Migrated source: `D:\insignia Tally invoice App\.agents\skills\`
- `.claude\skills` in the same source is a symlink farm pointing at `.agents\skills`; treated as duplicate, not re-migrated.
- Other candidate sources (VS Code extension-bundled, VS Code built-in, Pub cache, other Downloads projects, ESSL/RenderHouse/fieldstaff) were **not** migrated; listed for reference only.

## 6. Safety & Exclusions Applied

- No `.git`, `node_modules`, `.env`, key/cert, or cache artifacts found in the migrated source.
- No secrets or credentials were copied; none were found in source.
- Source directory was not modified (read-only copy).
- No existing project files were overwritten (destination was empty).

## 7. Unresolved Items

- Git repository initialization in project: PENDING (not performed; awaiting approval).
- WhatsApp business number: PENDING CONFIGURATION (client to provide).
- Nemotron 3.5 Lightning capability evidence: PENDING (see `docs/AGENT_COMPARISON.md`).