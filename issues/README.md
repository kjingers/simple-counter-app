# Simple Counter App - GitHub Issues

This folder contains markdown representations of GitHub issues for implementing the Simple Counter App.

## Project Overview

**Target**: A vanilla HTML/CSS/JS counter app hosted on Azure Static Web Apps (Free tier)

**Total Estimated Effort**: 4-6 hours across all phases

## Issues Summary

| Issue # | Title | Labels | Status | Depends On | Estimated Effort |
|---------|-------|--------|--------|------------|------------------|
| [#0](./phase-0-project-setup.md) | Phase 0: Project Setup | `phase:0`, `type:infrastructure`, `priority:high` | Ready | None | 30 min |
| [#1](./phase-1-core-counter-logic.md) | Phase 1: Core Counter Logic | `phase:1`, `type:feature`, `priority:high` | Blocked | #0 | 1-2 hours |
| [#2](./phase-2-styling-ui.md) | Phase 2: Styling & UI | `phase:2`, `type:feature`, `priority:medium` | Blocked | #1 | 1-2 hours |
| [#3](./phase-3-persistence.md) | Phase 3: Persistence | `phase:3`, `type:feature`, `priority:medium` | Blocked | #2 | 30-45 min |
| [#4](./phase-4-azure-deployment.md) | Phase 4: Azure Deployment | `phase:4`, `type:infrastructure`, `priority:high` | Blocked | #3 | 1-2 hours |

## Dependency Graph

```
Phase 0: Project Setup (Ready)
    │
    ▼
Phase 1: Core Counter Logic (Blocked by #0)
    │
    ▼
Phase 2: Styling & UI (Blocked by #1)
    │
    ▼
Phase 3: Persistence (Blocked by #2)
    │
    ▼
Phase 4: Azure Deployment (Blocked by #3)
```

## Label Definitions

### Phase Labels
- `phase:0` - Infrastructure setup
- `phase:1` - Foundation/core logic
- `phase:2` - UI/UX features
- `phase:3` - Data persistence
- `phase:4` - Deployment

### Type Labels
- `type:feature` - New functionality
- `type:infrastructure` - Setup/deployment work

### Priority Labels
- `priority:high` - Critical path
- `priority:medium` - Important but not blocking

### Status Labels
- `status:ready` - Can be started now
- `status:blocked` - Waiting on dependency

## Next Steps

1. **Start with Issue #0** - Project Setup is ready to begin
2. After completing each phase, mark the next phase as `status:ready`
3. Use `code` mode to implement each phase
4. Use `swa-deploy` mode for Phase 4 Azure deployment

## Related Documents

- [Implementation Plan](../implementation-plan.md) - Full technical details
- [Requirements](../requirements.md) - Original requirements document

---

*Created: 2026-01-10*
*Mode: Issue Creator*
