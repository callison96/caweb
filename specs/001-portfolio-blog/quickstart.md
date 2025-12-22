# Quickstart: Portfolio Blog Website

**Feature**: Portfolio Blog Website  
**Date**: 2025-12-22  
**Technology**: Hugo Static Site Generator

## Prerequisites

Before starting, ensure you have:

- **Hugo Extended** v0.121.0 or higher ([Installation Guide](https://gohugo.io/installation/))
- **Git** for version control
- **Text editor** (VS Code, Sublime, etc.)
- **Node.js** v18+ (optional, for advanced asset processing)
- **Go** 1.20+ (optional, Hugo is pre-compiled)

### Install Hugo (macOS)

```bash
# Using Homebrew
brew install hugo

# Verify installation (must be Extended version)
hugo version
# Expected output: hugo v0.121+ extended
```

###Install Hugo (Windows)

```bash
# Using Chocolatey
choco install hugo-extended

# Or download from https://github.com/gohugoio/hugo/releases
```

### Install Hugo (Linux)

```bash
# Download and install from releases
wget https://github.com/gohugoio/hugo/releases/download/v0.121.0/hugo_extended_0.121.0_linux-amd64.tar.gz
tar -xzf hugo_extended_0.121.0_linux-amd64.tar.gz
sudo mv hugo /usr/local/bin/

# Verify
hugo version
```

---

## Project Setup

### 1. Create New Hugo Site

```bash
# Navigate to your projects directory
cd ~/projects

# Create new Hugo site
hugo new site portfolio-blog --format yaml
cd portfolio-blog

# Initialize Git repository
git init
git add .
git commit -m "Initial Hugo site structure"
```

### 2. Install Theme

Choose one of these recommended themes:

#### Option A: PaperMod (Recommended for blogs)

```bash
# Add theme as Git submodule
git submodule add --depth=1 https://github.com/adityatelange/hugo-PaperMod.git themes/PaperMod
git submodule update --init --recursive

# Configure theme in config.yaml
echo 'theme: PaperMod' >> config.yaml
```

#### Option B: Stack (Recommended for portfolios)

```bash
git submodule add https://github.com/CaiJimmy/hugo-theme-stack.git themes/stack
echo 'theme: stack' >> config.yaml
```

#### Option C: Custom Theme (Advanced)

```bash
# Create custom theme from scratch
hugo new theme custom
echo 'theme: custom' >> config.yaml
```

### 3. Configure Site

Edit `config.yaml`:

```yaml
baseURL: "https://yourname.com/"
languageCode: "en-us"
title: "Your Name - Software Engineer"
theme: "PaperMod"  # or your chosen theme

# Site parameters
params:
  author: "Your Name"
  description: "Software engineer specializing in backend development and distributed systems"
  keywords: ["software engineer", "portfolio", "blog", "python", "go"]
  
  # Profile information (for homepage)
  profileMode:
    enabled: true
    title: "Your Name"
    subtitle: "Software Engineer & Technology Leader"
    imageUrl: "/images/profile-photo.jpg"
    imageTitle: "Profile Photo"
    buttons:
      - name: "Blog"
        url: "/blog"
      - name: "Portfolio"
        url: "/portfolio"
      - name: "Resume"
        url: "/resume.pdf"
  
  # Social links
  socialIcons:
    - name: "github"
      url: "https://github.com/yourusername"
    - name: "linkedin"
      url: "https://linkedin.com/in/yourusername"
    - name: "twitter"
      url: "https://twitter.com/yourusername"
    - name: "email"
      url: "mailto:your.email@example.com"

# Menu configuration
menu:
  main:
    - name: "Home"
      url: "/"
      weight: 1
    - name: "Blog"
      url: "/blog/"
      weight: 2
    - name: "Portfolio"
      url: "/portfolio/"
      weight: 3
    - name: "About"
      url: "/about/"
      weight: 4

# Content organization
taxonomies:
  category: categories
  tag: tags
  tech: technologies

# Output formats
outputs:
  home:
    - HTML
    - RSS
    - JSON  # For search index
  section:
    - HTML
    - RSS

# Markup configuration
markup:
  highlight:
    codeFences: true
    lineNos: true
    lineNumbersInTable: true
    noClasses: false
    style: "monokai"
  goldmark:
    renderer:
      unsafe: true  # Allow HTML in markdown

# Performance
minify:
  minifyOutput: true

# Privacy
privacy:
  googleAnalytics:
    disable: true  # Use privacy-focused analytics instead
```

### 4. Create Content Structure

```bash
# Create content directories
mkdir -p content/blog/posts
mkdir -p content/portfolio/projects
mkdir -p static/images/{blog,portfolio}

# Create homepage
cat > content/_index.md << 'EOF'
---
title: "Your Name"
type: "profile"
---

# Welcome

I'm a software engineer specializing in backend development, distributed systems, and cloud architecture.
EOF

# Create blog section
cat > content/blog/_index.md << 'EOF'
---
title: "Blog"
---

Articles about software engineering, programming, and technology.
EOF

# Create portfolio section
cat > content/portfolio/_index.md << 'EOF'
---
title: "Portfolio"
---

Selected software engineering projects showcasing my skills and experience.
EOF
```

### 5. Add Sample Content

#### Create a Sample Blog Post

```bash
# Using Hugo's new command
hugo new blog/posts/my-first-post.md

# Or manually create content/blog/posts/my-first-post.md
cat > content/blog/posts/my-first-post.md << 'EOF'
---
title: "Getting Started with Hugo"
date: 2025-12-22T10:00:00-08:00
draft: false
author: "Your Name"
description: "Learn how to build a fast, modern website with Hugo static site generator"
categories:
  - "Web Development"
tags:
  - "Hugo"
  - "Static Sites"
  - "JAMstack"
---

# Introduction

Hugo is an incredibly fast static site generator written in Go.

## Why Hugo?

- **Speed**: Builds in milliseconds
- **Flexibility**: Powerful templating
- **No Dependencies**: Single binary

## Getting Started

```bash
hugo new site my-site
cd my-site
hugo server
```

Now your site is running at http://localhost:1313!
EOF
```

#### Create a Sample Portfolio Project

```bash
cat > content/portfolio/projects/sample-project.md << 'EOF'
---
title: "E-Commerce Platform"
date: 2025-11-01T00:00:00Z
draft: false
description: "Full-stack e-commerce platform with real-time inventory management"
summary: "Built a scalable e-commerce solution handling 10k+ daily transactions"
technologies:
  - "Python"
  - "FastAPI"
  - "React"
  - "PostgreSQL"
category: "Web Application"
project_type: "Professional"
demo_url: "https://demo.example.com"
source_url: "https://github.com/yourusername/ecommerce"
highlights:
  - "Processes 10,000+ transactions per day"
  - "99.9% uptime over 6 months"
  - "Reduced checkout time by 40%"
weight: 10
---

## Challenge

Build a robust e-commerce platform that can handle high traffic...

## Solution

Implemented a microservices architecture using FastAPI and React...

## Results

Successfully launched platform serving thousands of daily users.
EOF
```

---

## Development Workflow

### Start Development Server

```bash
# Start Hugo server with drafts enabled
hugo server -D

# Server runs at http://localhost:1313
# Auto-reloads on file changes
```

### Create New Content

```bash
# New blog post
hugo new blog/posts/my-new-post.md

# New portfolio project
hugo new portfolio/projects/my-project.md

# New page
hugo new about.md
```

### Build for Production

```bash
# Build static site
hugo --minify

# Output in public/ directory
# Deploy public/ folder to hosting
```

### Common Commands

```bash
# Check Hugo version
hugo version

# List all content
hugo list all

# Validate site (check for errors)
hugo --buildStats

# Clean build artifacts
rm -rf public/ resources/

# Update theme
git submodule update --remote --merge
```

---

## Optional: Setup Netlify CMS

### 1. Create Admin Interface

```bash
# Create admin directory
mkdir -p static/admin

# Create config file
cat > static/admin/config.yml << 'EOF'
backend:
  name: git-gateway
  branch: main

media_folder: "static/images"
public_folder: "/images"

collections:
  - name: "blog"
    label: "Blog Posts"
    folder: "content/blog/posts"
    create: true
    slug: "{{slug}}"
    fields:
      - {label: "Title", name: "title", widget: "string"}
      - {label: "Date", name: "date", widget: "datetime"}
      - {label: "Draft", name: "draft", widget: "boolean", default: true}
      - {label: "Author", name: "author", widget: "string"}
      - {label: "Description", name: "description", widget: "text"}
      - {label: "Categories", name: "categories", widget: "list", max: 3}
      - {label: "Tags", name: "tags", widget: "list", max: 10}
      - {label: "Featured Image", name: "featured_image", widget: "image", required: false}
      - {label: "Body", name: "body", widget: "markdown"}
  
  - name: "portfolio"
    label: "Portfolio Projects"
    folder: "content/portfolio/projects"
    create: true
    slug: "{{slug}}"
    fields:
      - {label: "Title", name: "title", widget: "string"}
      - {label: "Date", name: "date", widget: "datetime"}
      - {label: "Description", name: "description", widget: "text"}
      - {label: "Technologies", name: "technologies", widget: "list"}
      - {label: "Category", name: "category", widget: "select", options: ["Web Application", "Mobile App", "Library/Tool"]}
      - {label: "Demo URL", name: "demo_url", widget: "string", required: false}
      - {label: "Source URL", name: "source_url", widget: "string", required: false}
      - {label: "Body", name: "body", widget: "markdown"}
EOF

# Create admin index.html
cat > static/admin/index.html << 'EOF'
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Content Manager</title>
</head>
<body>
  <script src="https://unpkg.com/netlify-cms@^2.0.0/dist/netlify-cms.js"></script>
</body>
</html>
EOF
```

### 2. Access Admin Interface

After deploying to Netlify:
- Navigate to `https://yoursite.com/admin/`
- Login with Netlify Identity
- Create and edit content through UI

---

## Deployment

### Option 1: Netlify (Recommended)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize site
netlify init

# Deploy
netlify deploy --prod
```

**netlify.toml** configuration:

```toml
[build]
  publish = "public"
  command = "hugo --minify"

[build.environment]
  HUGO_VERSION = "0.121.0"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    X-Content-Type-Options = "nosniff"
```

### Option 2: Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Follow prompts to configure
```

### Option 3: GitHub Pages

```bash
# Create .github/workflows/gh-pages.yml
mkdir -p .github/workflows
cat > .github/workflows/gh-pages.yml << 'EOF'
name: Deploy Hugo site to Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          submodules: recursive
      
      - name: Setup Hugo
        uses: peaceiris/actions-hugo@v2
        with:
          hugo-version: '0.121.0'
          extended: true
      
      - name: Build
        run: hugo --minify
      
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./public
EOF
```

---

## Testing & Validation

### Local Testing

```bash
# Build and check for errors
hugo --buildStats

# Check for broken links (install htmltest)
brew install htmltest
hugo && htmltest public/

# Validate markdown
npm install -g markdownlint-cli
markdownlint content/**/*.md
```

### Performance Testing

```bash
# Install Lighthouse CI
npm install -g @lhci/cli

# Run after deploying
lhci autorun --config=lighthouserc.json
```

**lighthouserc.json**:

```json
{
  "ci": {
    "collect": {
      "url": ["http://localhost:1313"]
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", {"minScore": 0.85}],
        "categories:accessibility": ["error", {"minScore": 0.9}],
        "categories:seo": ["error", {"minScore": 0.9}]
      }
    }
  }
}
```

---

## Next Steps

1. **Customize Theme**: Edit `layouts/` to override theme templates
2. **Add Analytics**: Integrate Cloudflare Analytics or Plausible
3. **Setup Search**: Implement Fuse.js client-side search
4. **Optimize Images**: Use Hugo image processing
5. **Add RSS**: Customize RSS template for better formatting
6. **Configure SEO**: Add meta tags, sitemap, robots.txt
7. **Enable Comments**: Integrate Disqus or utterances (optional)

---

## Troubleshooting

### Hugo Server Not Starting

```bash
# Check Hugo version
hugo version

# Clear cache and rebuild
hugo --cleanDestinationDir

# Check for port conflicts
lsof -i :1313
```

### Theme Not Loading

```bash
# Update submodules
git submodule update --init --recursive

# Verify theme in config.yaml
grep "theme:" config.yaml
```

### Build Errors

```bash
# Enable verbose output
hugo --verbose

# Check for draft content
hugo list drafts
```

---

## Resources

- [Hugo Documentation](https://gohugo.io/documentation/)
- [Hugo Themes](https://themes.gohugo.io/)
- [Hugo Discourse Forum](https://discourse.gohugo.io/)
- [Netlify CMS Documentation](https://www.netlifycms.org/docs/)
- [JAMstack Best Practices](https://jamstack.org/best-practices/)

## Expected Development Time

- **Initial Setup**: 30 minutes
- **Theme Configuration**: 1-2 hours
- **Content Migration**: Varies by amount
- **Customization**: 2-5 hours
- **Deployment Setup**: 30 minutes
- **Total MVP**: 4-8 hours for basic site
