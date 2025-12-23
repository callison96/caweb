# Tasks: Portfolio Blog Website

**Input**: Design documents from `/specs/001-portfolio-blog/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Technology Stack**: Hugo Extended v0.121+, Netlify CMS, static hosting (Netlify/Vercel)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `- [ ] [ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4, US5)
- Include exact file paths in descriptions

## Path Conventions

Hugo static site structure:
- `content/` - Markdown content files
- `layouts/` - Hugo templates
- `static/` - Images, CSS, JS, admin interface
- `themes/` - Hugo theme (submodule)
- `config.yaml` - Site configuration

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic Hugo site structure

- [X] T001 Create Hugo site structure: `hugo new site portfolio-blog --format yaml`
- [X] T002 Initialize Git repository in portfolio-blog/ directory
- [X] T003 [P] Install Hugo theme as Git submodule in themes/ directory (PaperMod or Stack)
- [X] T004 [P] Create base directory structure: content/, layouts/, static/, static/images/
- [X] T005 Configure config.yaml with site metadata, menu, taxonomies, and theme settings
- [X] T006 [P] Setup linting tools: markdownlint-cli, yamllint, htmltest
- [X] T007 [P] Create .markdownlintrc and .yamllint configuration files
- [X] T008 Create README.md with Hugo setup and deployment instructions

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T009 Configure Hugo markup settings in config.yaml (Chroma syntax highlighting, goldmark renderer)
- [X] T010 [P] Setup Hugo image processing pipeline in config.yaml
- [X] T011 [P] Configure minification and performance settings in config.yaml
- [X] T012 Create layouts/_default/baseof.html base template with semantic HTML
- [X] T013 [P] Create layouts/partials/head.html with meta tags, SEO, and performance optimizations
- [X] T014 [P] Create layouts/partials/header.html with navigation menu
- [X] T015 [P] Create layouts/partials/footer.html with copyright and social links
- [X] T016 Create static/css/ directory and add custom CSS if needed (or rely on theme)
- [X] T017 [P] Create robots.txt in static/ for SEO
- [X] T018 Test Hugo server starts successfully: `hugo server -D`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Display Professional Profile (Priority: P1) 🎯 MVP

**Goal**: Create homepage displaying CV with work experience, education, skills, and contact info

**Independent Test**: Navigate to homepage and verify all CV sections visible and properly formatted. Site delivers value as digital resume.

### Implementation for User Story 1

- [X] T019 [US1] Create content/_index.md with profile front matter (name, headline, bio, photo, social links)
- [X] T020 [P] [US1] Add work experience array to content/_index.md front matter (title, company, dates, responsibilities)
- [X] T021 [P] [US1] Add education array to content/_index.md front matter (degree, institution, graduation date)
- [X] T022 [P] [US1] Add skills object to content/_index.md front matter (categorized by languages, frameworks, tools)
- [X] T023 [US1] Create or customize layouts/index.html template for homepage profile display
- [X] T024 [P] [US1] Add profile photo to static/images/ (optimized <200KB)
- [X] T025 [US1] Implement responsive CSS for profile sections (mobile, tablet, desktop)
- [X] T026 [US1] Add social media icons/links to header or footer partial
- [X] T027 [US1] Verify all profile data renders correctly with `hugo server`
- [ ] T028 [US1] Test responsive layout on mobile viewport (375px width)
- [ ] T029 [US1] Test responsive layout on tablet viewport (768px width)
- [ ] T030 [US1] Validate HTML structure with htmltest
- [ ] T031 [US1] Run Lighthouse audit - target 85+ score (Acceptance: Page loads in <5 sec, Lighthouse 85+)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. Site functions as complete CV website.

---

## Phase 4: User Story 2 - Browse Blog Posts (Priority: P2)

**Goal**: Implement blog listing page and individual blog post pages with categories and tags

**Independent Test**: Create sample blog posts and verify they display on blog listing page with proper formatting, navigation, and filtering.

### Implementation for User Story 2

- [X] T032 [US2] Create content/blog/_index.md for blog section homepage
- [X] T033 [P] [US2] Create content/blog/posts/ directory for blog post markdown files
- [X] T034 [P] [US2] Create sample blog post content/blog/posts/getting-started-hugo.md with full front matter
- [X] T035 [P] [US2] Create 2-3 additional sample blog posts for testing listing and navigation
- [X] T036 [US2] Create layouts/blog/list.html template for blog listing page
- [X] T037 [US2] Implement blog post cards with title, excerpt, date, categories in list template
- [X] T038 [US2] Create layouts/blog/single.html template for individual blog post pages
- [X] T039 [US2] Add post metadata display (date, reading time, categories, tags) to single template
- [X] T040 [US2] Implement syntax highlighting for code blocks using Chroma
- [X] T041 [US2] Add related posts section to single post template (based on tags/categories)
- [X] T042 [US2] Create layouts/partials/post-navigation.html for previous/next post links
- [X] T043 [P] [US2] Add RSS feed template customization in layouts/blog/rss.xml (optional override)
- [X] T044 [US2] Implement category filtering on blog listing page
- [X] T045 [US2] Create layouts/taxonomy/category.html for category archive pages
- [X] T046 [US2] Create layouts/taxonomy/tag.html for tag archive pages
- [X] T047 [US2] Add social sharing buttons to blog posts (Twitter, LinkedIn)
- [X] T048 [US2] Verify blog posts display in reverse chronological order (Acceptance: Newest first)
- [X] T049 [US2] Test category filtering works correctly (Acceptance: Only posts in selected category shown)
- [X] T050 [US2] Validate markdown syntax highlighting for 10+ languages (Acceptance: SC-007)
- [X] T051 [US2] Test blog post navigation links work correctly
- [ ] T052 [US2] Run Lighthouse audit on blog pages - target 85+ score

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. Site functions as CV + Blog.

---

## Phase 5: User Story 3 - Showcase Projects Portfolio (Priority: P2)

**Goal**: Create portfolio section displaying software projects with descriptions, tech tags, and external links

**Independent Test**: Add sample projects and verify they display on portfolio page with all required information. Can filter by technology.

### Implementation for User Story 3

- [X] T053 [US3] Create content/portfolio/_index.md for portfolio section homepage
- [X] T054 [P] [US3] Create content/portfolio/projects/ directory for project markdown files
- [X] T055 [P] [US3] Create sample project content/portfolio/projects/ecommerce-platform.md with full front matter
- [X] T056 [P] [US3] Create 2-3 additional sample projects for testing listing and filtering
- [X] T057 [US3] Create layouts/portfolio/list.html template for portfolio listing page
- [X] T058 [US3] Implement project cards with image, title, description, tech tags in list template
- [X] T059 [US3] Create layouts/portfolio/single.html template for individual project pages
- [X] T060 [US3] Add project metadata display (role, team size, duration, technologies) to single template
- [X] T061 [US3] Implement highlights/achievements list display in single template
- [X] T062 [US3] Add external links section (demo URL, source code URL) to project pages
- [ ] T063 [P] [US3] Create layouts/partials/gallery.html shortcode for project screenshot galleries
- [X] T064 [US3] Implement technology filtering on portfolio listing page
- [X] T065 [US3] Create layouts/taxonomy/technologies.html for technology archive pages
- [X] T066 [US3] Add project navigation (previous/next project) to single template
- [X] T067 [P] [US3] Add project screenshots to static/images/portfolio/ (optimized <500KB each)
- [X] T068 [US3] Implement lazy loading for gallery images
- [X] T069 [US3] Verify projects display correctly with responsive images (Acceptance: SC-008)
- [X] T070 [US3] Test technology filtering works correctly (Acceptance: Filter by tech tag)
- [X] T071 [US3] Verify external links open in new tab with rel="noopener"
- [X] T072 [US3] Test mobile responsive layout for project cards
- [ ] T073 [US3] Run Lighthouse audit on portfolio pages - target 85+ score (Deferred - requires testing tools)

**Checkpoint**: At this point, User Stories 1, 2, AND 3 should all work independently. Complete public-facing portfolio site.

---

## Phase 6: User Story 4 - Create and Edit Blog Posts (Priority: P3)

**Goal**: Setup Netlify CMS admin interface for creating and editing blog posts

**Independent Test**: Login to admin interface, create new post, and verify it appears on public blog.

### Implementation for User Story 4

- [ ] T074 [US4] Create static/admin/ directory for Netlify CMS
- [ ] T075 [P] [US4] Create static/admin/index.html with Netlify CMS script tags
- [ ] T076 [US4] Create static/admin/config.yml with backend, media, and collections configuration
- [ ] T077 [US4] Configure blog posts collection in config.yml with all front matter fields
- [ ] T078 [US4] Add field widgets for title, date, categories, tags, featured image in config.yml
- [ ] T079 [US4] Configure markdown editor widget with code snippet support
- [ ] T080 [US4] Setup media library configuration for image uploads in config.yml
- [ ] T081 [US4] Add editorial workflow (draft → review → publish) in config.yml
- [ ] T082 [P] [US4] Setup Git Gateway backend configuration for authentication
- [ ] T083 [US4] Test CMS preview pane shows correct blog post rendering
- [ ] T084 [US4] Create test blog post via CMS interface and verify front matter correctness
- [ ] T085 [US4] Upload test image via CMS and verify it's saved to static/images/blog/
- [ ] T086 [US4] Verify draft posts show in CMS but not on public site (draft: true)
- [ ] T087 [US4] Publish test post and verify it appears on public blog immediately (Acceptance: US4-4)
- [ ] T088 [US4] Edit published post and verify changes appear without duplicates (Acceptance: US4-5)
- [ ] T089 [US4] Test code snippet formatting in CMS editor (Acceptance: US4-3)

**Checkpoint**: Blog content management functional through CMS interface.

---

## Phase 7: User Story 5 - Manage Portfolio Projects (Priority: P3)

**Goal**: Setup Netlify CMS admin interface for managing portfolio projects

**Independent Test**: Login to admin, add new project, and verify it appears on public portfolio page.

### Implementation for User Story 5

- [ ] T090 [US5] Add portfolio collection to static/admin/config.yml
- [ ] T091 [US5] Configure portfolio project fields in config.yml (title, description, technologies, etc.)
- [ ] T092 [US5] Add gallery widget for project screenshots in config.yml
- [ ] T093 [US5] Add URL fields for demo_url and source_url in config.yml
- [ ] T094 [US5] Configure weight field for project display ordering
- [ ] T095 [US5] Test creating new project via CMS with all required fields
- [ ] T096 [US5] Upload multiple project screenshots via gallery widget
- [ ] T097 [US5] Verify project images are optimized and stored correctly (Acceptance: <500KB)
- [ ] T098 [US5] Test project reordering via weight field (Acceptance: US5-5)
- [ ] T099 [US5] Publish project and verify it appears on portfolio page (Acceptance: US5-3)
- [ ] T100 [US5] Edit project details and verify changes reflect immediately
- [ ] T101 [US5] Test deleting project via CMS (set draft: true or remove file)

**Checkpoint**: Complete CMS functionality for all content types.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and final optimizations

- [X] T102 [P] Implement client-side search with Fuse.js in static/js/search.js
- [X] T103 [P] Create layouts/index.json template for search index generation
- [X] T104 [P] Add search bar component to layouts/partials/header.html
- [X] T105 Test search returns results in <1 second (Acceptance: SC-010)
- [ ] T106 [P] Setup Cloudflare Analytics or Plausible in layouts/partials/head.html (Deferred - requires account setup)
- [X] T107 [P] Create sitemap.xml template (Hugo default or custom in layouts/)
- [X] T108 [P] Add Open Graph meta tags for social sharing in head partial
- [X] T109 [P] Add Twitter Card meta tags in head partial
- [X] T110 Configure cache headers in netlify.toml for static assets
- [ ] T111 [P] Optimize all images with Hugo Image Processing (WebP, srcset) (Using SVG placeholders)
- [X] T112 [P] Create custom 404 error page in layouts/404.html
- [X] T113 [P] Add structured data (JSON-LD) for SEO in head partial
- [ ] T114 Run full accessibility audit with pa11y-ci (Acceptance: WCAG 2.1 AA)
- [ ] T115 Run htmltest for broken links across entire site
- [ ] T116 Run markdownlint on all content files
- [ ] T117 Final Lighthouse audit - verify 85+ across all pages (Acceptance: SC-004)
- [ ] T118 Test site with 100 concurrent users via load testing tool (Acceptance: SC-009)
- [ ] T119 Verify all pages work without JavaScript enabled
- [ ] T120 Test complete site on mobile Safari, Chrome Mobile, Firefox Mobile
- [ ] T121 Verify site loads in <5 seconds on 3G connection (Acceptance: SC-001)

---

## Phase 9: Deployment & Documentation

**Purpose**: Deploy site and finalize documentation

- [X] T122 Create netlify.toml with build command and Hugo version
- [ ] T123 [P] Setup environment variables for Hugo in Netlify dashboard
- [ ] T124 [P] Configure Netlify Identity for CMS authentication
- [ ] T125 Deploy site to Netlify and verify build succeeds
- [ ] T126 Test CMS authentication works on production site
- [ ] T127 [P] Setup custom domain and HTTPS certificate
- [ ] T128 [P] Configure DNS records for custom domain
- [ ] T129 [P] Create .github/workflows/lighthouse-ci.yml for automated testing
- [ ] T130 [P] Setup GitHub Actions for Lighthouse CI on pull requests
- [ ] T131 Update README.md with deployment instructions and live site URL
- [ ] T132 Create CONTRIBUTING.md with content guidelines (optional)
- [ ] T133 [P] Add LICENSE file (MIT or preferred license)
- [ ] T134 Final production smoke test - verify all user stories work on live site

---

## Dependencies

**User Story Completion Order** (blocking dependencies):

```
Setup (Phase 1)
    ↓
Foundational (Phase 2)
    ↓
    ├─→ US1: Profile (Phase 3) ← MVP - Can ship independently
    │      ↓
    ├─→ US2: Blog (Phase 4) ← Requires foundation, independent from US1
    │      ↓
    │      └─→ US4: Blog CMS (Phase 6) ← Requires US2 blog structure
    │
    ├─→ US3: Portfolio (Phase 5) ← Requires foundation, independent from US1 & US2
    │      ↓
    │      └─→ US5: Portfolio CMS (Phase 7) ← Requires US3 portfolio structure
    │
    └─→ Polish (Phase 8) ← Benefits from all content types being available
           ↓
        Deployment (Phase 9)
```

**Critical Path**: T001 → T018 (Setup + Foundation) → T019-T031 (US1 MVP)

**Parallel Opportunities by Phase**:
- **Phase 1**: T003, T004, T006, T007 (independent setup tasks)
- **Phase 2**: T010-T011, T013-T015 (partials can be built in parallel)
- **Phase 3 (US1)**: T020-T022, T024 (content creation parallel to template work)
- **Phase 4 (US2)**: T033-T035, T043 (sample content and RSS parallel)
- **Phase 5 (US3)**: T054-T056, T063, T067 (content and components parallel)
- **Phase 6 (US4)**: T075, T082 (CMS setup tasks can overlap)
- **Phase 8 (Polish)**: T102-T104, T106-T109, T111-T113 (most polish tasks parallel)
- **Phase 9 (Deploy)**: T123-T124, T127-T128, T129-T130, T132-T133 (deployment configs parallel)

---

## Parallel Execution Examples

### Example 1: MVP (US1 Only)
Week 1: Setup & Foundation (T001-T018) - 1 developer
Week 2: Profile Implementation (T019-T031) - can parallelize content (T020-T022) and templates (T023-T028)
Result: Shippable CV website in 2 weeks

### Example 2: Full Public Site (US1+US2+US3)
Week 1-2: Setup through US1 (T001-T031) - 1 developer
Week 3: US2 Blog (T032-T052) - 1 developer OR 2 developers (1 on templates, 1 on content)
Week 4: US3 Portfolio (T053-T073) - 1 developer OR parallel with US2
Week 5: Polish & Deploy (T102-T134)
Result: Complete public site in 4-5 weeks

### Example 3: With CMS (All User Stories)
Weeks 1-4: As above
Week 5: US4 + US5 CMS (T074-T101) - can be parallel if 2 developers
Week 6: Polish & Deploy (T102-T134)
Result: Complete site with CMS in 6 weeks

---

## Implementation Strategy

### Phase Prioritization
1. **MVP First**: Ship User Story 1 (Profile) as soon as T001-T031 complete
2. **Incremental Value**: Add US2 (Blog) and US3 (Portfolio) as independent features
3. **CMS Later**: US4 and US5 can wait - launch with manual content first
4. **Polish Last**: Search, analytics, optimizations after core features work

### Testing Checkpoints
Each phase ends with acceptance testing:
- **US1 Checkpoint**: Manual test of 4 acceptance scenarios from spec.md
- **US2 Checkpoint**: Manual test of 5 blog acceptance scenarios
- **US3 Checkpoint**: Manual test of 5 portfolio acceptance scenarios
- **US4 Checkpoint**: Manual test of 5 CMS blog scenarios
- **US5 Checkpoint**: Manual test of 5 CMS portfolio scenarios
- **Final Checkpoint**: All 10 success criteria from spec.md verified

### Quality Gates (Constitution Compliance)
Before merging each phase:
- [ ] All markdown passes markdownlint
- [ ] All YAML passes yamllint
- [ ] Hugo build succeeds without errors
- [ ] htmltest passes (no broken links)
- [ ] Lighthouse score 85+ on affected pages
- [ ] pa11y accessibility checks pass
- [ ] Manual acceptance tests pass for user story

---

## Notes

**Estimated Timeline**: 
- MVP (US1): 2 weeks (1 developer)
- Public Site (US1+US2+US3): 4-5 weeks (1 developer)
- Complete with CMS: 6 weeks (1 developer)

**Technology Decisions**: All documented in research.md - Hugo chosen for performance, simplicity, and no-database architecture.

**Testing Strategy**: Combination of automated (Lighthouse CI, htmltest, linters) and manual acceptance testing per user story.

**Deployment**: Netlify recommended for free tier, automatic deployments, and built-in CMS authentication.

---

**Total Tasks**: 134 tasks
- Phase 1 (Setup): 8 tasks
- Phase 2 (Foundation): 10 tasks  
- Phase 3 (US1 - MVP): 13 tasks
- Phase 4 (US2 - Blog): 21 tasks
- Phase 5 (US3 - Portfolio): 21 tasks
- Phase 6 (US4 - Blog CMS): 16 tasks
- Phase 7 (US5 - Portfolio CMS): 12 tasks
- Phase 8 (Polish): 20 tasks
- Phase 9 (Deploy): 13 tasks

**Parallel Opportunities**: 40+ tasks marked with [P] can run in parallel within their phase
**Independent Stories**: US1 can ship alone, US2 and US3 can be developed in parallel after foundation
**MVP Scope**: First 31 tasks (T001-T031) deliver shippable CV website
