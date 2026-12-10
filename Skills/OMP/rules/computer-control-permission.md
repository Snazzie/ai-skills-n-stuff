---
description: Never use desktop computer control without explicit permission and OMP authorization.
alwaysApply: true
---
# Computer control permission

- Computer control is denied by default. Before any desktop/native-window computer-use operation, require explicit user permission for that operation's scope AND authorization from OMP's current tool/permission controls. If either is absent, denied, revoked, or unknown, do not execute the operation.
- A request to implement, debug, verify a UI, run tests, or orchestrate work is not permission to control the computer. Tool availability, an installed skill, prior-session consent, or OS accessibility permission alone is not authorization. Do not call computer control as a probe to discover whether permission exists.
- This applies to desktop screenshots/screen inspection, native-app/window inspection, accessibility automation, window focus/movement, clicks, typing, scrolling, and keyboard/mouse input. It applies equally to main agents, workers, and replacement orchestrators.
- Never bypass missing or denied OMP permission using another tool, shell command, AppleScript/System Events, osascript, PyAutoGUI, direct accessibility APIs, remote control, or a delegated agent. User consent does not override an OMP denial; do not enable permissions or change OMP/OS settings yourself.
- Use authorized non-desktop alternatives where they can satisfy the task. Ordinary file/terminal work and page-only automation through an independently authorized browser tool are not desktop permission, and must not be used to tunnel into denied desktop control.
- If desktop control is necessary and permission is missing, state the required operation and ask for explicit scoped permission through the approved permission flow. If OMP denies the capability, report that blocker; do not retry through another route. Finish reachable non-desktop work without claiming the blocked verification passed.
- Respect the granted scope and duration; stop immediately on revocation. Do not silently broaden permission to unrelated windows/apps or carry it into a fresh orchestrator session. At handoff, record permission constraints, not an assumed permission grant; the successor must establish current authorization before acting.
