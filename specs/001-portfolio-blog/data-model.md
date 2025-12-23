# Data Model: Portfolio Blog Website

**Feature**: Portfolio Blog Website  
**Date**: 2025-12-22  
**Technology**: Hugo Static Site Generator

## Content Types

Hugo uses "content types" to organize different kinds of pages. Each type has its own front matter schema and templates.

### 1. Profile (Homepage)

**Location**: `content/_index.md`  
**Purpose**: Site owner's CV/professional profile (User Story 1 - P1)  
**Type**: Single page

**Front Matter Schema**:
```yaml
---
title: "Your Name"
type: "profile"
layout: "home"

# Personal Info
headline: "Software Engineer & Technology Leader"
bio: "Brief professional summary paragraph"
email: "your.email@example.com"
phone: "+1-234-567-8900"
location: "City, State"
photo: "/images/profile-photo.jpg"

# Social Links
social:
  - name: "GitHub"
    url: "https://github.com/username"
    icon: "github"
  - name: "LinkedIn"
    url: "https://linkedin.com/in/username"
    icon: "linkedin"
  - name: "Twitter"
    url: "https://twitter.com/username"
    icon: "twitter"

# Work Experience
experience:
  - title: "Senior Software Engineer"
    company: "Tech Corp"
    location: "San Francisco, CA"
    startDate: "2021-01"
    endDate: ""  # Empty for current position
    current: true
    responsibilities: |
      - Led development of microservices architecture
      - Mentored team of 5 junior engineers
      - Improved system performance by 40%
  
  - title: "Software Engineer"
    company: "Startup Inc"
    location: "Remote"
    startDate: "2018-06"
    endDate: "2020-12"
    current: false
    responsibilities: |
      - Built RESTful APIs using Python/FastAPI
      - Implemented CI/CD pipelines
      - Reduced deployment time by 60%

# Education
education:
  - degree: "B.S. Computer Science"
    institution: "University Name"
    location: "City, State"
    graduationDate: "2018-05"
    achievements: |
      - GPA: 3.8/4.0
      - Dean's List 2016-2018
      - Senior Project: Machine Learning Application

# Skills (Categorized)
skills:
  languages:
    - Python
    - JavaScript/TypeScript
    - Go
    - SQL
  frameworks:
    - React
    - FastAPI
    - Hugo
    - Django
  tools:
    - Git
    - Docker
    - Kubernetes
    - AWS
  methodologies:
    - Agile/Scrum
    - Test-Driven Development
    - CI/CD
    - Microservices

# Certifications (Optional)
certifications:
  - name: "AWS Certified Solutions Architect"
    issuer: "Amazon Web Services"
    date: "2023-03"
    credential: "ABC123XYZ"
---

Extended bio content in markdown format goes here.
This appears on the homepage below the structured profile data.
```

**Validation Rules**:
- `title` (required): Site owner's name
- `headline` (required): Professional tagline
- `bio` (required): 2-3 sentence summary
- `email` (required): Contact email
- `photo` (optional): Profile image path
- `experience` (required): At least 1 work entry
- `education` (optional): Educational background
- `skills` (required): At least one skill category
- `social` (optional): Social media links

---

### 2. Blog Post

**Location**: `content/blog/posts/*.md`  
**Purpose**: Individual blog articles (User Story 2 - P2)  
**Type**: Regular page

**Front Matter Schema**:
```yaml
---
title: "Understanding Go Concurrency Patterns"
slug: "go-concurrency-patterns"  # URL-friendly (optional, defaults to filename)
date: 2025-12-15T10:00:00-08:00
lastmod: 2025-12-16T14:30:00-08:00
draft: false  # Set to true for unpublished posts

# Metadata
author: "Your Name"
description: "A deep dive into Go's concurrency primitives and common patterns for building concurrent applications."
excerpt: "Learn how to effectively use goroutines, channels, and select statements to build robust concurrent systems."

# Taxonomy
categories:
  - "Programming"
  - "Backend Development"
tags:
  - "Go"
  - "Concurrency"
  - "Design Patterns"

# Media
featured_image: "/images/blog/go-concurrency.jpg"
featured_image_alt: "Diagram showing Go concurrency model"

# SEO
keywords:
  - "golang concurrency"
  - "goroutines tutorial"
  - "go channels"
seo_title: "Go Concurrency Patterns: Complete Guide"  # Optional override

# Reading Time (auto-calculated by Hugo)
# readingTime: 8  # Manual override if needed

# Social Sharing
twitter_card: "summary_large_image"
og_type: "article"

# Related Content (optional)
related_posts:
  - "go-error-handling-best-practices"
  - "building-rest-apis-with-go"
---

# Main content in Markdown

This is the full blog post content with **formatting**, code blocks, images, etc.

## Code Example

```go
package main

import "fmt"

func main() {
    ch := make(chan int)
    go func() {
        ch <- 42
    }()
    fmt.Println(<-ch)
}
```

## Conclusion

Summary and call-to-action.
```

**Validation Rules**:
- `title` (required): Post title
- `date` (required): Publication date/time
- `draft` (required): Boolean, false for published
- `author` (required): Author name
- `description` (required): SEO meta description (150-160 chars)
- `categories` (optional): Max 3 categories
- `tags` (optional): Max 10 tags
- `featured_image` (optional): Hero image for post
- Content body (required): Minimum 300 words

---

### 3. Portfolio Project

**Location**: `content/portfolio/projects/*.md`  
**Purpose**: Software project showcases (User Story 3 - P2)  
**Type**: Regular page

**Front Matter Schema**:
```yaml
---
title: "E-Commerce Platform"
slug: "ecommerce-platform"
date: 2025-11-20T00:00:00Z
draft: false

# Project Metadata
description: "Full-stack e-commerce platform with real-time inventory management"
summary: "Built a scalable e-commerce solution handling 10k+ daily transactions with microservices architecture."

# Project Details
role: "Lead Developer"
team_size: 4
duration: "6 months"
year: 2025

# Technologies
technologies:
  - "Python"
  - "FastAPI"
  - "React"
  - "PostgreSQL"
  - "Redis"
  - "Docker"
  - "AWS"

# Categories for filtering
category: "Web Application"  # Web Application, Mobile App, Library/Tool, DevOps, Data Engineering
project_type: "Professional"  # Professional, Personal, Open Source

# Media
featured_image: "/images/portfolio/ecommerce-hero.jpg"
gallery:
  - image: "/images/portfolio/ecommerce-1.jpg"
    caption: "Product listing page"
  - image: "/images/portfolio/ecommerce-2.jpg"
    caption: "Shopping cart interface"
  - image: "/images/portfolio/ecommerce-3.jpg"
    caption: "Admin dashboard"

# Links
demo_url: "https://demo.example.com"
source_url: "https://github.com/username/ecommerce"
case_study_url: ""  # Optional detailed case study

# Highlights
highlights:
  - "Reduced page load time by 50% through caching strategy"
  - "Implemented real-time inventory sync across 5 warehouses"
  - "Achieved 99.9% uptime over 6-month period"

# Display Order (lower numbers appear first)
weight: 10

# SEO
keywords:
  - "ecommerce development"
  - "microservices architecture"
  - "react fastapi"
---

# Full Project Description

## Challenge

Describe the problem this project solved or the goal it achieved.

## Solution

Explain the technical approach and architecture.

### Key Features

- Feature 1: Description
- Feature 2: Description
- Feature 3: Description

## Technical Implementation

### Architecture

Describe the system architecture, components, and how they interact.

### Interesting Problems Solved

Detail 2-3 interesting technical challenges and how you solved them.

## Results & Impact

- Quantifiable outcomes (performance improvements, user growth, etc.)
- Business impact
- Lessons learned

## Screenshots & Demos

[Images displayed from gallery front matter]
```

**Validation Rules**:
- `title` (required): Project name
- `date` (required): Project completion/publication date
- `description` (required): Short description (1-2 sentences)
- `technologies` (required): Minimum 1 technology tag
- `category` (required): One of predefined categories
- `featured_image` (optional): Main project image
- `demo_url` or `source_url` (required): At least one external link
- Content body (required): Detailed project description

---

### 4. Static Pages

**Locations**: `content/about.md`, `content/contact.md`, etc.  
**Purpose**: Additional informational pages  
**Type**: Single page

**Front Matter Schema**:
```yaml
---
title: "About Me"
slug: "about"
date: 2025-12-22T00:00:00Z
layout: "single"  # Uses single-page template
menu:
  main:
    weight: 10  # Position in navigation menu
---

Page content in Markdown.
```

---

## Taxonomy Structure

Hugo's built-in taxonomy system handles categorization.

### Categories

**Purpose**: Broad classification for blog posts and projects  
**Examples**: Programming, DevOps, Design, Career, Tutorials

**Configuration** (`config.toml`):
```toml
[taxonomies]
  category = "categories"
  tag = "tags"
  tech = "technologies"  # Custom taxonomy for projects
```

### Tags

**Purpose**: Specific topics, keywords  
**Examples**: Python, Docker, API Design, Performance, Testing

### Technologies (Custom Taxonomy)

**Purpose**: Filter projects by tech stack  
**Examples**: React, Python, AWS, PostgreSQL

---

## Relationships Between Content Types

```
Profile (Homepage)
    ↓
    ├─→ Blog Posts (linked from "Latest Posts" section)
    │      └─→ Related Posts (via tags/categories)
    │
    └─→ Portfolio Projects (linked from "Featured Projects" section)
           └─→ Related Projects (via technologies)
```

**Navigation Flow**:
1. Visitor lands on Profile homepage (CV)
2. Can navigate to Blog section (list of posts)
3. Can navigate to Portfolio section (list of projects)
4. Can filter blog by category/tag
5. Can filter portfolio by technology
6. Each post/project has links to related content

---

## Data Validation & Quality

### Build-Time Validation

Hugo validates at build time:
- Required front matter fields present
- Valid YAML syntax
- Valid dates
- No broken internal links

### Content Quality Checks

**Automated** (via CI/CD):
```bash
# Markdown linting
markdownlint content/**/*.md

# Front matter validation
hugo --buildStats --ignoreCache

# Broken link checking (after build)
htmltest public/
```

**Manual Checklist**:
- [ ] All required front matter fields filled
- [ ] SEO descriptions 150-160 characters
- [ ] Images optimized (<500KB)
- [ ] Alt text for all images
- [ ] No spelling/grammar errors
- [ ] Code snippets have language specified

---

## Content Organization Best Practices

### File Naming
- Use lowercase kebab-case: `understanding-go-concurrency.md`
- Match slug to filename for consistency
- Date prefix optional: `2025-12-15-post-title.md`

### Image Organization
```
static/
└── images/
    ├── profile-photo.jpg
    ├── blog/
    │   ├── post-1-hero.jpg
    │   └── post-1-diagram.png
    └── portfolio/
        ├── project-1-hero.jpg
        ├── project-1-screenshot-1.jpg
        └── project-1-screenshot-2.jpg
```

### Content Versioning
- All content in Git
- Commit messages: `content: add blog post "Go Concurrency Patterns"`
- Use `draft: true` for work-in-progress
- Tag releases: `v1.0.0` for major site updates

---

## Search Index Structure

Generated at build time for client-side search (Fuse.js):

```json
[
  {
    "title": "Blog Post Title",
    "type": "blog",
    "content": "Full text content for searching",
    "excerpt": "Short description",
    "url": "/blog/posts/post-title/",
    "date": "2025-12-15",
    "tags": ["Go", "Concurrency"],
    "categories": ["Programming"]
  },
  {
    "title": "Project Title",
    "type": "portfolio",
    "content": "Full project description",
    "excerpt": "Short summary",
    "url": "/portfolio/projects/project-name/",
    "technologies": ["Python", "React"],
    "category": "Web Application"
  }
]
```

**Index Generation** (Hugo template):
```go-html-template
{{- $pages := where .Site.RegularPages "Type" "in" (slice "blog" "portfolio") -}}
{{- $searchIndex := slice -}}
{{- range $pages -}}
  {{- $item := dict
      "title" .Title
      "type" .Type
      "content" .Plain
      "excerpt" (.Summary | plainify)
      "url" .RelPermalink
      "date" (.Date.Format "2006-01-02")
      "tags" .Params.tags
      "categories" .Params.categories
      "technologies" .Params.technologies
  -}}
  {{- $searchIndex = $searchIndex | append $item -}}
{{- end -}}
{{- $searchIndex | jsonify -}}
```

---

## State Transitions

### Blog Post Lifecycle
1. **Draft**: `draft: true` - Not published, not in sitemap
2. **Published**: `draft: false` - Visible on site, in RSS feed
3. **Updated**: `lastmod` date changed - Appears in "Recently Updated"
4. **Archived**: Move to `content/archive/` (optional, for old content)

### Portfolio Project Lifecycle
1. **Draft**: Work in progress
2. **Published**: Live on portfolio page
3. **Featured**: `weight: 1-10` - Appears on homepage
4. **Archived**: Remove or set `draft: true`

---

## Performance Considerations

### Content Optimization
- **Images**: Process with Hugo Image Processing (resize, WebP)
- **Code blocks**: Highlight at build time (no client-side JS)
- **Markdown**: Convert to semantic HTML at build
- **Search index**: Generate once at build, cache on CDN

### Lazy Loading Strategy
- Featured images: `loading="lazy"`
- Gallery images: `loading="lazy"`
- Off-screen content: Load on scroll (intersection observer)

---

## Summary

This data model supports:
- ✅ User Story 1: Professional profile with structured CV data
- ✅ User Story 2: Blog posts with categories, tags, and metadata
- ✅ User Story 3: Portfolio projects with tech filtering
- ✅ User Story 4: Admin-editable via Netlify CMS (front matter maps to form fields)
- ✅ User Story 5: Project management via CMS
- ✅ FR-009: SEO-friendly URLs via slugs
- ✅ FR-010: Categorization and tagging
- ✅ FR-012: Content persistence in Git
- ✅ FR-016: RSS feed generation
- ✅ FR-019: Search functionality via generated index
