# Research: Portfolio Blog Website with Hugo

**Feature**: Portfolio Blog Website  
**Date**: 2025-12-22  
**Technology Choice**: Hugo Static Site Generator

## Technology Decisions

### Decision: Hugo Static Site Generator

**What was chosen**: Hugo v0.121+ (Extended version for SCSS/PostCSS support)

**Why chosen**:
- **Performance**: Hugo is the fastest static site generator (builds in milliseconds)
- **No Runtime Dependencies**: Pure static HTML/CSS/JS - meets SC-001 (<5 sec load time)
- **Built-in Blog Support**: Native content management with front matter, taxonomies, and pagination
- **SEO Optimized**: Generates semantic HTML, supports sitemaps, RSS feeds (FR-016), and meta tags
- **Theme Ecosystem**: Rich library of responsive, accessible themes
- **Markdown Native**: Perfect for blog posts with code syntax highlighting (FR-007, FR-018)
- **No Database Required**: Content in markdown files (FR-012) - simple backup and version control
- **Portfolio Ready**: Custom content types support both blog posts and portfolio projects
- **Responsive by Default**: Modern themes follow mobile-first design (FR-005)

**Alternatives considered**:
- **Jekyll**: Slower builds, Ruby dependency
- **Next.js/Gatsby**: Require Node.js runtime, more complex for static content
- **WordPress**: Database overhead, performance issues, security concerns
- **Eleventy**: Good choice but smaller ecosystem than Hugo

---

### Decision: Content Structure

**What was chosen**: Hugo's content organization with custom archetypes

**Rationale**:
```
content/
├── _index.md              # Homepage (CV/Profile)
├── about.md               # Extended bio/about page
├── blog/
│   ├── _index.md          # Blog listing page
│   └── posts/
│       ├── post-1.md      # Individual blog posts
│       └── post-2.md
└── portfolio/
    ├── _index.md          # Portfolio listing page
    └── projects/
        ├── project-1.md   # Individual project pages
        └── project-2.md
```

**Why this structure**:
- Separates blog and portfolio content types (FR-002, FR-004)
- Hugo automatically generates list pages (_index.md)
- Supports taxonomies (categories/tags) for filtering (FR-010)
- Clean URLs: `/blog/post-title`, `/portfolio/project-name` (FR-009)

**Alternatives considered**:
- Flat structure: Harder to maintain, poor organization
- Database-driven: Against static site philosophy

---

### Decision: Theme Selection Approach

**What was chosen**: Start with a minimal, accessible Hugo theme and customize

**Recommended themes**:
1. **PaperMod**: Clean, fast, excellent SEO, dark mode support
2. **Stack**: Modern design, good for developer portfolios
3. **Terminal**: Minimalist, developer-focused aesthetic
4. **Custom**: Build on Hugo Boilerplate for full control

**Why this approach**:
- Ensures WCAG 2.1 AA compliance (Constitution Principle III)
- Responsive out-of-box (FR-005)
- Customizable for personal branding
- Active maintenance and community support

**Alternatives considered**:
- Building from scratch: Time-consuming, reinventing the wheel
- Premium themes: Unnecessary cost for personal project

---

### Decision: Admin Interface Strategy

**What was chosen**: Netlify CMS (Decap CMS) or Forestry.io for content management

**Rationale**:
- **Git-based**: Content stored as markdown files in repository (FR-012)
- **No backend required**: Works with static hosting
- **Markdown editor**: WYSIWYG with markdown support (FR-007)
- **Image uploads**: Handles FR-013 with automatic optimization via hosting
- **Authentication**: OAuth integration for owner-only access (FR-014)
- **Preview**: Live preview before publishing (US4)
- **Open source**: Netlify CMS (Decap) is free and actively maintained

**Implementation approach**:
- Add `admin/` folder with config.yml
- Configure collections for blog posts and portfolio projects
- Enable media library for image uploads
- Deploy with Hugo site to same hosting

**Alternatives considered**:
- **Manual editing**: Not user-friendly for non-technical owner
- **WordPress API**: Adds unnecessary complexity and database
- **Custom admin**: Violates Constitution Principle I (simplicity)

---

### Decision: Hosting Platform

**What was chosen**: Netlify or Vercel

**Why chosen**:
- **Free tier**: Sufficient for personal portfolio site
- **Auto-deployment**: Git push triggers rebuild (zero-downtime)
- **CDN**: Global edge network (meets SC-001, SC-009)
- **HTTPS**: Free SSL certificates
- **Forms**: Contact form support without backend
- **Analytics**: Built-in or integrates with third-party (FR-020)
- **Image optimization**: Automatic resize and compression (FR-013, SC-008)
- **Preview deployments**: Test before production

**Alternatives considered**:
- **GitHub Pages**: No Hugo build support, limited features
- **AWS S3 + CloudFront**: More complex setup, cost overhead
- **Traditional hosting**: Manual deployment, no CI/CD

---

### Decision: Image Optimization Strategy

**What was chosen**: Responsive images with Hugo image processing + hosting CDN

**Implementation**:
```hugo
{{- $image := resources.Get "images/project.jpg" -}}
{{- $thumb := $image.Resize "600x" -}}
{{- $medium := $image.Resize "1200x" -}}
<img src="{{ $thumb.RelPermalink }}" 
     srcset="{{ $thumb.RelPermalink }} 600w, {{ $medium.RelPermalink }} 1200w"
     sizes="(max-width: 600px) 600px, 1200px"
     loading="lazy" />
```

**Why this approach**:
- Meets SC-008 (<500KB per image)
- Hugo processes images at build time
- Lazy loading improves performance (SC-004)
- Responsive images serve appropriate sizes

**Alternatives considered**:
- Client-side optimization: Poor performance
- Manual resizing: Error-prone, not scalable

---

### Decision: Search Implementation

**What was chosen**: Fuse.js client-side search with JSON index

**Rationale**:
- **No backend**: Pure JavaScript solution
- **Fast**: Meets SC-010 (<1 sec search results)
- **Fuzzy matching**: Better UX for typos
- **Hugo integration**: Generate search index at build time

**Implementation approach**:
```hugo
# Generate search index
{{ range .Site.RegularPages }}
{
  "title": "{{ .Title }}",
  "content": "{{ .Plain }}",
  "permalink": "{{ .Permalink }}",
  "tags": {{ .Params.tags | jsonify }}
}
{{ end }}
```

**Alternatives considered**:
- **Algolia**: External service dependency, cost
- **Lunr.js**: Larger bundle size than Fuse.js
- **Server-side search**: Against static site philosophy

---

### Decision: Syntax Highlighting

**What was chosen**: Hugo's built-in Chroma syntax highlighter

**Rationale**:
- **Built-in**: No external dependencies
- **10+ languages**: Meets SC-007 requirement
- **Multiple themes**: Customizable color schemes
- **Line numbers**: Enhanced code readability
- **Copy button**: Add with minimal JavaScript

**Configuration**:
```toml
[markup.highlight]
  codeFences = true
  lineNos = true
  lineNumbersInTable = true
  noClasses = false
  style = "monokai"
```

**Alternatives considered**:
- **Prism.js**: Client-side, slower page load
- **Highlight.js**: Adds JavaScript overhead

---

### Decision: Analytics Implementation

**What was chosen**: Cloudflare Web Analytics or Plausible (privacy-focused)

**Rationale**:
- **Privacy-compliant**: No cookies, GDPR friendly
- **Performance**: Lightweight script (<1KB)
- **Free tier**: Cloudflare or self-hosted Plausible
- **Key metrics**: Page views, referrers, popular posts (FR-020)

**Alternatives considered**:
- **Google Analytics**: Privacy concerns, heavy script
- **Self-hosted Matomo**: Requires server infrastructure

---

### Decision: Testing Strategy

**What was chosen**: Multi-layered approach for static sites

**Test Types**:

1. **Content Validation** (Unit):
   - Hugo build must succeed without errors
   - Markdown linting (markdownlint)
   - Front matter schema validation
   - Broken link checking (htmltest)

2. **Visual/Integration Tests**:
   - Lighthouse CI for performance (SC-004)
   - Responsive design testing (BrowserStack or manual)
   - Accessibility audits (axe-core, Pa11y)

3. **Acceptance Tests** (User Story validation):
   - Manual testing checklist per user story
   - Screenshot comparison (Percy or Chromatic)
   - End-to-end tests (Playwright or Cypress) for critical paths

**Rationale**:
- Static sites need different testing than dynamic apps
- Build-time validation catches content errors early
- Performance testing ensures SC-001, SC-004, SC-005
- Accessibility testing ensures Constitution Principle III

**Tools**:
- `hugo --buildStats` for build validation
- `markdownlint-cli` for content quality
- `htmltest` for broken links
- Lighthouse CI in GitHub Actions
- `pa11y-ci` for accessibility

---

### Decision: RSS Feed Generation

**What was chosen**: Hugo's built-in RSS template with customization

**Rationale**:
- **Built-in**: Hugo generates RSS automatically (FR-016)
- **Customizable**: Override default template for better formatting
- **Standards compliant**: Valid RSS 2.0 feed
- **Per-section**: Separate feeds for blog vs portfolio if needed

**Configuration**:
```toml
[outputs]
  home = ["HTML", "RSS"]
  section = ["HTML", "RSS"]
```

---

### Decision: Performance Optimization

**What was chosen**: Multi-pronged approach

**Strategies**:
1. **Asset Pipeline**:
   - Hugo Pipes for CSS/JS bundling and minification
   - PostCSS for CSS optimization
   - Fingerprinting for cache busting

2. **Image Optimization**:
   - WebP format with fallback
   - Responsive images via srcset
   - Lazy loading (loading="lazy")

3. **Critical CSS**:
   - Inline critical CSS in <head>
   - Defer non-critical CSS

4. **CDN Delivery**:
   - Netlify/Vercel edge network
   - HTTP/2 push for critical assets

**Expected Results**:
- Lighthouse score >90/100 (exceeds SC-004 requirement of 85)
- First Contentful Paint <1.5s
- Time to Interactive <3s

---

## Technical Stack Summary

| Component | Technology | Rationale |
|-----------|-----------|-----------|
| Site Generator | Hugo v0.121+ Extended | Fastest SSG, built-in features |
| Content Format | Markdown + YAML front matter | Simple, portable, version-controlled |
| Styling | SCSS/PostCSS | Modern CSS with Hugo Pipes |
| Admin CMS | Netlify CMS (Decap) | Git-based, no backend |
| Hosting | Netlify or Vercel | Free, CDN, auto-deploy |
| Search | Fuse.js | Client-side, fast, no backend |
| Syntax Highlighting | Chroma (built-in) | No dependencies, 100+ languages |
| Analytics | Cloudflare Analytics | Privacy-focused, lightweight |
| Testing | Lighthouse CI + htmltest + markdownlint | Comprehensive static site testing |
| Image Processing | Hugo Image Processing | Build-time optimization |

---

## Architecture Decisions

### Content-First Approach
- All content in Git repository (version controlled)
- No database required (simplicity, Constitution Principle I)
- Easy backup and portability

### JAMstack Architecture
- **J**avaScript: Minimal, progressive enhancement
- **A**PIs: Only for optional features (analytics, CMS auth)
- **M**arkup: Pre-built HTML for speed

### Performance-First Design
- Static HTML delivery (no server processing)
- CDN edge caching
- Optimized assets at build time
- Meets all performance success criteria (SC-001, SC-004, SC-005, SC-009)

---

## Resolved Clarifications

All NEEDS CLARIFICATION items from Technical Context are now resolved:

1. **Language/Version**: Hugo v0.121+ (Go-based, but no Go coding needed)
2. **Primary Dependencies**: Hugo Extended, Netlify CMS, Fuse.js
3. **Storage**: Git repository (markdown files)
4. **Testing**: Lighthouse CI, htmltest, markdownlint, manual acceptance tests
5. **Target Platform**: Static hosting (Netlify/Vercel), modern browsers
6. **Project Type**: Single static site project
7. **Performance Goals**: 
   - <5 sec page load (SC-001)
   - 85+ Lighthouse score (SC-004)
   - <500KB images (SC-008)
   - 100 concurrent visitors (SC-009)
8. **Constraints**: 
   - Static hosting only
   - No server-side processing
   - Content in Git repository
9. **Scale/Scope**: Personal portfolio, 1 owner, expected <10k monthly visitors

---

## Next Steps

With research complete, proceed to Phase 1:
1. Create data-model.md defining content types and structure
2. Define content schemas (front matter structure)
3. Create quickstart.md for local development setup
4. Update agent context with Hugo technologies
