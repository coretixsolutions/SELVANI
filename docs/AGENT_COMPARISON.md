# SÉLVANI — Agent Comparison

**Phase:** 00  
**Compared agents:** Glyph Cluster (active) vs Nemotron 3.5 Lightning (not directly inspected)

## 1. Evidence Boundary

- Glyph Cluster capabilities are verified by direct observation of the tool surface exposed in this session and commands actually executed.
- Nemotron 3.5 Lightning could **not** be directly inspected from inside this session. References to "nemotron" exist in local Freebuff/Manicode chat/db files, but those were not opened (they may contain user/project data). **No capability is assumed from the name.** Nemotron fields below are marked UNKNOWN pending user-provided evidence.

## 2. Glyph Cluster (self — directly observed)

| Capability | Observation | Evidence |
|---|---|---|
| Identity | Glyph Cluster (stealth/early access via Vercel AI Gateway; underlying model/company not announced) | Session system identity |
| File read | Yes (`read_files`: text + images, line ranges) | Tool schema |
| File edit | Yes (`str_replace` exact-match edits) | Tool schema |
| File create/overwrite | Yes (`write_file`) | Tool schema |
| Directory list/search | Yes (`list_directory`, `glob`, `code_search`/ripgrep) | Tool schema |
| Terminal execution | Yes (`run_terminal_command`, SYNC/BACKGROUND, bash on Windows) | Tool schema; commands executed in this audit |
| Web research/fetch | Yes (`web_search`, `read_url`) | Tool schema |
| Skill loading/install | Yes (`skill` tool; `npx skills add` with user confirmation) | Tool schema / system instructions |
| Task tracking | Yes (`write_todos`) | Tool schema |
| User clarification | Yes (`ask_user`) | Tool schema |
| Image generation | Yes (`generate_image`) | Tool schema |
| Project context limit | Not discoverable in-session | UNKNOWN (no introspection tool) |
| Test execution | Can run tests via terminal; none present in empty workspace | Capability PASS, N/A (no tests) |

**Strengths (evidence-based):** robust local file/terminal tooling, structured edits, ripgrep search, web research/fetch, explicit safety/verification guidance, skill discovery.  
**Limitations/unknowns:** context window/token limit not introspectable; cannot verify external agent UI-only capabilities.

## 3. Nemotron 3.5 Lightning (NOT directly inspected)

| Capability | Status | Evidence needed |
|---|---|---|
| Actual model identity/build | UNKNOWN | Screenshot/config/model card |
| Tool access (files/terminal/web/MCP) | UNKNOWN | Agent settings/tooling screenshot or config export |
| File edit capability | UNKNOWN | Demonstration/screenshot/config |
| Project context limit | UNKNOWN | Official/configured limit from UI/docs |
| Skill discovery paths | UNKNOWN | Agent config/docs/screenshot |
| Ability to run tests | UNKNOWN | Capability/config/screenshot |

## 4. Recommendation (preliminary, evidence-based)

- **Primary for Phase 00 audit/documentation/execution:** Glyph Cluster — already active in this workspace with verified file/terminal tools; all Phase 00 actions were executed by it.
- **Secondary/alternative:** Nemotron 3.5 Lightning — **cannot be assigned a capability-based role without inspectable evidence.** Please provide screenshots/config for Nemotron (model identity, tool access, terminal/file edit, context limits, skill discovery, test running). On receipt, this document will be updated with cited evidence and a final primary/secondary recommendation.

## 5. Requested User Input

Please provide Nemotron 3.5 Lightning screenshots or configuration exports covering the items in section 3. If unavailable, those fields remain UNKNOWN and Nemotron is treated as unverified.