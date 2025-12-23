# Content Schema: Portfolio Project

**Purpose**: Defines the structure for portfolio project content in Hugo  
**Location**: `content/portfolio/projects/*.md`  
**Format**: YAML Front Matter + Markdown Body

## JSON Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "PortfolioProject",
  "type": "object",
  "required": ["title", "date", "draft", "description", "technologies", "category"],
  "properties": {
    "title": {
      "type": "string",
      "minLength": 5,
      "maxLength": 80,
      "description": "Project name"
    },
    "slug": {
      "type": "string",
      "pattern": "^[a-z0-9-]+$",
      "description": "URL-friendly slug"
    },
    "date": {
      "type": "string",
      "format": "date-time",
      "description": "Project completion or publication date"
    },
    "draft": {
      "type": "boolean",
      "description": "Draft status"
    },
    "description": {
      "type": "string",
      "minLength": 50,
      "maxLength": 200,
      "description": "Short project description"
    },
    "summary": {
      "type": "string",
      "minLength": 100,
      "maxLength": 400,
      "description": "Longer summary for listings"
    },
    "role": {
      "type": "string",
      "description": "Your role in the project"
    },
    "team_size": {
      "type": "integer",
      "minimum": 1,
      "description": "Number of team members"
    },
    "duration": {
      "type": "string",
      "description": "Project duration (e.g., '6 months')"
    },
    "year": {
      "type": "integer",
      "minimum": 2000,
      "maximum": 2100,
      "description": "Year project was completed"
    },
    "technologies": {
      "type": "array",
      "minItems": 1,
      "maxItems": 15,
      "items": {
        "type": "string"
      },
      "description": "Technologies used"
    },
    "category": {
      "type": "string",
      "enum": [
        "Web Application",
        "Mobile App",
        "Library/Tool",
        "DevOps",
        "Data Engineering",
        "Machine Learning",
        "Game Development",
        "Desktop Application",
        "Other"
      ],
      "description": "Project category"
    },
    "project_type": {
      "type": "string",
      "enum": ["Professional", "Personal", "Open Source", "Academic"],
      "description": "Project classification"
    },
    "featured_image": {
      "type": "string",
      "pattern": "^/images/.*\\.(jpg|jpeg|png|webp)$",
      "description": "Hero image path"
    },
    "gallery": {
      "type": "array",
      "maxItems": 10,
      "items": {
        "type": "object",
        "required": ["image"],
        "properties": {
          "image": {
            "type": "string",
            "description": "Image path"
          },
          "caption": {
            "type": "string",
            "description": "Image caption"
          }
        }
      },
      "description": "Project screenshots gallery"
    },
    "demo_url": {
      "type": "string",
      "format": "uri",
      "description": "Live demo URL"
    },
    "source_url": {
      "type": "string",
      "format": "uri",
      "description": "Source code URL (GitHub, GitLab, etc.)"
    },
    "case_study_url": {
      "type": "string",
      "format": "uri",
      "description": "Link to detailed case study"
    },
    "highlights": {
      "type": "array",
      "maxItems": 10,
      "items": {
        "type": "string"
      },
      "description": "Key achievements or metrics"
    },
    "weight": {
      "type": "integer",
      "minimum": 1,
      "maximum": 100,
      "description": "Display order (lower = higher priority)"
    },
    "keywords": {
      "type": "array",
      "maxItems": 10,
      "items": {
        "type": "string"
      },
      "description": "SEO keywords"
    }
  },
  "anyOf": [
    {"required": ["demo_url"]},
    {"required": ["source_url"]}
  ]
}
```

## Example YAML Front Matter

```yaml
---
title: "Real-Time Analytics Dashboard"
slug: "analytics-dashboard"
date: 2025-11-15T00:00:00Z
draft: false

description: "Real-time data visualization dashboard processing 1M+ events/day with sub-second latency"
summary: "Built a scalable analytics platform using React, FastAPI, and Apache Kafka to provide real-time insights for e-commerce operations. Reduced reporting latency from hours to seconds."

role: "Tech Lead"
team_size: 3
duration: "4 months"
year: 2025

technologies:
  - "React"
  - "TypeScript"
  - "FastAPI"
  - "Python"
  - "Apache Kafka"
  - "PostgreSQL"
  - "Redis"
  - "Docker"
  - "Kubernetes"
  - "AWS"

category: "Web Application"
project_type: "Professional"

featured_image: "/images/portfolio/analytics-hero.jpg"
gallery:
  - image: "/images/portfolio/analytics-dashboard.jpg"
    caption: "Main dashboard with real-time metrics"
  - image: "/images/portfolio/analytics-charts.jpg"
    caption: "Interactive data visualizations"
  - image: "/images/portfolio/analytics-filters.jpg"
    caption: "Advanced filtering and segmentation"

demo_url: "https://demo-analytics.example.com"
source_url: ""  # Private repository
case_study_url: ""

highlights:
  - "Processes 1M+ events per day with <500ms latency"
  - "Reduced reporting time from 4 hours to real-time"
  - "Achieved 99.95% uptime over 6-month period"
  - "Handles 500+ concurrent dashboard users"
  - "Decreased AWS costs by 30% through optimization"

weight: 5

keywords:
  - "real-time analytics"
  - "data visualization"
  - "react dashboard"
  - "kafka streaming"
---
```

## Validation Rules

### Required Field Combinations
- Must have either `demo_url` OR `source_url` (or both)
- If `gallery` provided, each item must have `image` field
- `category` must be one of predefined enum values

### Content Quality Rules
- **Title**: Clear project name, 5-80 characters
- **Description**: Concise summary, 50-200 characters
- **Summary**: Detailed overview, 100-400 characters
- **Technologies**: At least 1, maximum 15 tech tags
- **Highlights**: Specific, quantifiable achievements
- **Images**: Optimized screenshots <500KB each

### Netlify CMS Field Mapping

```yaml
# In admin/config.yml
collections:
  - name: "portfolio"
    label: "Portfolio Projects"
    folder: "content/portfolio/projects"
    create: true
    slug: "{{slug}}"
    fields:
      - {label: "Project Name", name: "title", widget: "string", required: true}
      - {label: "Slug", name: "slug", widget: "string", required: false}
      - {label: "Date", name: "date", widget: "datetime", required: true}
      - {label: "Draft", name: "draft", widget: "boolean", default: true}
      - {label: "Description", name: "description", widget: "text", pattern: [".{50,200}", "50-200 characters"], required: true}
      - {label: "Summary", name: "summary", widget: "text", required: false}
      - {label: "Your Role", name: "role", widget: "string", required: false}
      - {label: "Team Size", name: "team_size", widget: "number", value_type: "int", min: 1, required: false}
      - {label: "Duration", name: "duration", widget: "string", required: false}
      - {label: "Year", name: "year", widget: "number", value_type: "int", min: 2000, required: false}
      - {label: "Technologies", name: "technologies", widget: "list", max: 15, required: true}
      - {label: "Category", name: "category", widget: "select", options: ["Web Application", "Mobile App", "Library/Tool", "DevOps", "Data Engineering", "Machine Learning", "Game Development", "Desktop Application", "Other"], required: true}
      - {label: "Project Type", name: "project_type", widget: "select", options: ["Professional", "Personal", "Open Source", "Academic"], required: false}
      - {label: "Featured Image", name: "featured_image", widget: "image", required: false}
      - label: "Gallery"
        name: "gallery"
        widget: "list"
        max: 10
        fields:
          - {label: "Image", name: "image", widget: "image"}
          - {label: "Caption", name: "caption", widget: "string"}
      - {label: "Demo URL", name: "demo_url", widget: "string", required: false}
      - {label: "Source Code URL", name: "source_url", widget: "string", required: false}
      - {label: "Case Study URL", name: "case_study_url", widget: "string", required: false}
      - {label: "Highlights", name: "highlights", widget: "list", max: 10, required: false}
      - {label: "Display Order", name: "weight", widget: "number", value_type: "int", min: 1, max: 100, hint: "Lower numbers appear first", required: false}
      - {label: "Body", name: "body", widget: "markdown", required: true}
```

## Output Contract (Generated HTML)

### Portfolio List Page (`/portfolio/`)

**URL**: `https://yoursite.com/portfolio/`

**HTML Structure**:
```html
<main class="portfolio-list">
  <header>
    <h1>Portfolio</h1>
    <p>Selected software engineering projects</p>
  </header>
  
  <div class="filters">
    <button data-filter="all">All</button>
    <button data-filter="Web Application">Web Apps</button>
    <button data-filter="Mobile App">Mobile</button>
    <button data-filter="Open Source">Open Source</button>
  </div>
  
  <section class="projects">
    <article class="project-card" data-category="Web Application">
      <img src="/images/portfolio/project-thumb.jpg" alt="Project screenshot" loading="lazy">
      <div class="project-info">
        <h2><a href="/portfolio/projects/project-slug/">Project Title</a></h2>
        <p class="description">Short project description...</p>
        <div class="technologies">
          <span class="tech-tag">React</span>
          <span class="tech-tag">Python</span>
          <span class="tech-tag">AWS</span>
        </div>
        <div class="links">
          <a href="https://demo.example.com" target="_blank" rel="noopener">View Demo →</a>
          <a href="https://github.com/user/repo" target="_blank" rel="noopener">Source Code</a>
        </div>
      </div>
    </article>
    <!-- More project cards -->
  </section>
</main>
```

### Individual Project Page

**URL**: `https://yoursite.com/portfolio/projects/project-slug/`

**HTML Structure**:
```html
<article class="portfolio-project">
  <header>
    <img src="/images/portfolio/featured.jpg" alt="Project hero image" class="hero-image">
    <div class="project-header">
      <div class="meta">
        <span class="category">Web Application</span>
        <span class="type">Professional</span>
        <span class="year">2025</span>
      </div>
      <h1>Project Title</h1>
      <p class="description">Project description</p>
      <div class="project-stats">
        <span>Role: Tech Lead</span>
        <span>Team: 3 people</span>
        <span>Duration: 4 months</span>
      </div>
      <div class="technologies">
        <span>React</span>
        <span>Python</span>
        <span>Kafka</span>
        <span>AWS</span>
      </div>
      <div class="external-links">
        <a href="https://demo.example.com" class="btn-demo">Live Demo →</a>
        <a href="https://github.com/user/repo" class="btn-source">View Source</a>
      </div>
    </div>
  </header>
  
  <section class="highlights">
    <h2>Key Achievements</h2>
    <ul>
      <li>Processes 1M+ events per day with <500ms latency</li>
      <li>Reduced reporting time from 4 hours to real-time</li>
      <li>Achieved 99.95% uptime over 6-month period</li>
    </ul>
  </section>
  
  <div class="project-content">
    <!-- Markdown content rendered to HTML -->
    <h2>Challenge</h2>
    <p>Problem description...</p>
    
    <h2>Solution</h2>
    <p>Technical approach...</p>
    
    <h2>Results</h2>
    <p>Outcomes and impact...</p>
  </div>
  
  <section class="gallery">
    <h2>Screenshots</h2>
    <div class="gallery-grid">
      <figure>
        <img src="/images/portfolio/screenshot-1.jpg" alt="Screenshot 1" loading="lazy">
        <figcaption>Main dashboard with real-time metrics</figcaption>
      </figure>
      <!-- More gallery images -->
    </div>
  </section>
  
  <footer class="project-footer">
    <nav class="project-navigation">
      <a href="/portfolio/projects/previous-project/">← Previous Project</a>
      <a href="/portfolio/projects/next-project/">Next Project →</a>
    </nav>
  </footer>
</article>
```

## Performance Requirements

- **Page Load**: <3 seconds for project pages (SC-001)
- **Lighthouse Score**: 85+ (SC-004)
- **Image Size**: <500KB per screenshot (SC-008)
- **Gallery Loading**: Lazy load images below fold
- **Technology Tags**: Static HTML, no client-side filtering overhead

## Accessibility Requirements

- **Semantic HTML**: `<article>`, `<figure>`, `<figcaption>`
- **Image Alt Text**: Required for all images
- **External Links**: `rel="noopener"` for security
- **Keyboard Navigation**: All interactive elements accessible
- **ARIA Labels**: For buttons and interactive elements
- **Focus Management**: Clear focus indicators
