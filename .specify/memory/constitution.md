<!--
================================================================================
SYNC IMPACT REPORT
================================================================================
Version Change: UNVERSIONED → 1.0.0
Change Type: MAJOR (Initial ratification of constitution)

Modified/Added Principles:
  - NEW: I. Code Quality Standards
  - NEW: II. Testing Standards (NON-NEGOTIABLE)
  - NEW: III. User Experience Consistency
  - NEW: IV. Performance Requirements

Removed Sections: None (initial version)

Templates Requiring Updates:
  ✅ plan-template.md - Constitution Check section aligns with quality gates
  ✅ spec-template.md - Acceptance scenarios and requirements support testing
  ✅ tasks-template.md - Test-first workflow and quality checkpoints included
  ⚠ checklist-template.md - May need quality/UX/perf checklist categories
  ⚠ agent-file-template.md - Should reference code style and performance standards

Follow-up TODOs:
  - Review checklist-template.md for alignment with new principles
  - Ensure agent-specific guidance files reference constitution
  - Add constitution compliance to PR template if not present

Version Bump Rationale:
  MAJOR.0.0 - Initial constitution establishes backward-incompatible governance
  that all future work must follow.
================================================================================
-->

# Caweb Project Constitution

## Core Principles

### I. Code Quality Standards

All code MUST maintain high quality through:

- **Linting & Formatting**: All code MUST pass configured linters (e.g., ruff, eslint, clippy) with zero warnings before commit
- **Type Safety**: Strong typing MUST be used where language supports it; all public APIs MUST have type annotations
- **Code Review**: All changes MUST be peer-reviewed before merge; reviewers MUST verify constitutional compliance
- **Documentation**: Public APIs MUST include docstrings/comments explaining purpose, parameters, return values, and side effects
- **Simplicity First**: YAGNI principle applies—complexity MUST be justified in the Constitution Check section of plan.md

**Rationale**: Quality gates prevent technical debt accumulation and ensure long-term maintainability. Automated checks reduce human error and review burden.

### II. Testing Standards (NON-NEGOTIABLE)

Test-first development is MANDATORY for all features:

- **Red-Green-Refactor**: Tests MUST be written first, verified to fail, then implementation makes them pass
- **Test Coverage**: Every user story MUST have independent acceptance tests validating its scenarios
- **Test Types**:
  - **Unit Tests**: Required for all business logic and utilities
  - **Integration Tests**: Required for API contracts, database interactions, and service boundaries
  - **Contract Tests**: Required when introducing or modifying external interfaces
- **Test Organization**: Tests MUST be organized by user story (e.g., US1, US2) to enable independent validation
- **No Implementation Before Tests**: Code without tests MUST NOT be merged

**Rationale**: TDD ensures requirements are testable, catches regressions early, and serves as living documentation. Test organization by user story enables incremental delivery.

### III. User Experience Consistency

User-facing features MUST deliver consistent, high-quality experiences:

- **Acceptance Scenarios**: Every user story MUST define testable Given-When-Then scenarios capturing expected UX
- **Independent Testing**: Each user story MUST be independently testable and deliver standalone value
- **Error Messaging**: All error states MUST provide clear, actionable messages to users
- **Accessibility**: UI components MUST follow accessibility standards (WCAG 2.1 AA minimum for web)
- **Responsive Design**: Web interfaces MUST function correctly across mobile, tablet, and desktop viewports
- **State Management**: UI state MUST be predictable; loading, error, and success states MUST be clearly communicated

**Rationale**: Consistent UX reduces user friction, improves adoption, and minimizes support burden. Testable acceptance criteria ensure features meet user needs.

### IV. Performance Requirements

Performance MUST be treated as a feature requirement:

- **Performance Goals**: plan.md MUST specify measurable performance targets (e.g., <200ms p95 latency, 60fps UI)
- **Resource Constraints**: Memory and CPU limits MUST be documented and validated in testing
- **Benchmarking**: Performance-critical paths MUST include benchmark tests tracking regression
- **Optimization Justification**: Performance optimizations MUST cite measurements proving necessity
- **Scalability**: Data structures and algorithms MUST be analyzed for computational complexity; O(n²) or worse MUST be justified
- **Monitoring**: Production systems MUST expose performance metrics (latency, throughput, resource usage)

**Rationale**: Proactive performance management prevents costly late-stage optimizations. Measurement-driven decisions avoid premature optimization while catching regressions.

## Quality Gates

All features MUST pass these gates before implementation:

1. **Constitution Check** (in plan.md): Verify compliance with all four principles; document any justified exceptions
2. **Test Planning**: Acceptance scenarios defined in spec.md before any code
3. **Automated Quality**: Linting, formatting, type checking automated in CI/CD
4. **Performance Validation**: Performance targets met in benchmark tests
5. **UX Review**: Acceptance scenarios validated by stakeholder or product owner

## Development Workflow

Standard feature development process:

1. **Specification**: Create spec.md with prioritized user stories and acceptance scenarios
2. **Planning**: Create plan.md with Constitution Check, performance goals, and technical approach
3. **Task Breakdown**: Generate tasks.md organized by user story
4. **Test-First Implementation**: For each user story, write tests → verify failure → implement → verify pass
5. **Quality Validation**: Run all linters, formatters, type checkers, and tests
6. **Review**: Peer review verifies constitutional compliance and quality
7. **Deployment**: Monitor performance metrics post-deployment

## Governance

This constitution supersedes all other development practices and documentation:

- **Binding Authority**: All pull requests and code reviews MUST verify compliance with these principles
- **Amendment Process**:
  - Amendments REQUIRE rationale documented in a proposal
  - Version bump follows semantic versioning (MAJOR for principle changes, MINOR for additions, PATCH for clarifications)
  - Last Amended date updated to amendment date
- **Complexity Justification**: Any violation of simplicity or architectural constraints MUST be documented in plan.md Complexity Tracking section
- **Compliance Review**: Constitution compliance is checked during:
  - Plan approval (Constitution Check section)
  - Code review (reviewer responsibility)
  - Post-implementation analysis (/speckit.analyze)
- **Guidance Files**: Runtime development guidance stored in `.specify/templates/agent-file-template.md` and auto-updated via `.specify/scripts/bash/update-agent-context.sh`

**Version**: 1.0.0 | **Ratified**: 2025-12-22 | **Last Amended**: 2025-12-22
