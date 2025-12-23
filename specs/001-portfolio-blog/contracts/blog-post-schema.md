# Content Schema: Blog Post

**Purpose**: Defines the structure for blog post content in Hugo  
**Location**: `content/blog/posts/*.md`  
**Format**: YAML Front Matter + Markdown Body

## JSON Schema

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "BlogPost",
  "type": "object",
  "required": ["title", "date", "draft", "author", "description"],
  "properties": {
    "title": {
      "type": "string",
      "minLength": 10,
      "maxLength": 100,
      "description": "Blog post title"
    },
    "slug": {
      "type": "string",
      "pattern": "^[a-z0-9-]+$",
      "description": "URL-friendly slug (optional, defaults to filename)"
    },
    "date": {
      "type": "string",
      "format": "date-time",
      "description": "Publication date and time"
    },
    "lastmod": {
      "type": "string",
      "format": "date-time",
      "description": "Last modification date (optional)"
    },
    "draft": {
      "type": "boolean",
      "description": "Draft status (true = unpublished)"
    },
    "author": {
      "type": "string",
      "minLength": 2,
      "maxLength": 100,
      "description": "Post author name"
    },
    "description": {
      "type": "string",
      "minLength": 50,
      "maxLength": 160,
      "description": "SEO meta description"
    },
    "excerpt": {
      "type": "string",
      "maxLength": 300,
      "description": "Short summary for post listings"
    },
    "categories": {
      "type": "array",
      "maxItems": 3,
      "items": {
        "type": "string"
      },
      "description": "Post categories"
    },
    "tags": {
      "type": "array",
      "maxItems": 10,
      "items": {
        "type": "string"
      },
      "description": "Post tags"
    },
    "featured_image": {
      "type": "string",
      "pattern": "^/images/.*\\.(jpg|jpeg|png|webp)$",
      "description": "Path to featured image"
    },
    "featured_image_alt": {
      "type": "string",
      "maxLength": 125,
      "description": "Alt text for featured image"
    },
    "keywords": {
      "type": "array",
      "maxItems": 10,
      "items": {
        "type": "string"
      },
      "description": "SEO keywords"
    },
    "seo_title": {
      "type": "string",
      "maxLength": 60,
      "description": "SEO title override"
    },
    "twitter_card": {
      "type": "string",
      "enum": ["summary", "summary_large_image"],
      "description": "Twitter card type"
    },
    "og_type": {
      "type": "string",
      "const": "article",
      "description": "OpenGraph type"
    },
    "related_posts": {
      "type": "array",
      "maxItems": 5,
      "items": {
        "type": "string"
      },
      "description": "Slugs of related posts"
    }
  }
}
```

## Example YAML Front Matter

```yaml
---
title: "Building Scalable Microservices with FastAPI"
slug: "fastapi-microservices-guide"
date: 2025-12-20T09:00:00-08:00
lastmod: 2025-12-21T10:30:00-08:00
draft: false

author: "Your Name"
description: "Learn how to design and implement scalable microservices using FastAPI, Docker, and Kubernetes for production environments."
excerpt: "A comprehensive guide to building microservices with Python's FastAPI framework, covering architecture patterns, deployment, and best practices."

categories:
  - "Backend Development"
  - "Architecture"
tags:
  - "Python"
  - "FastAPI"
  - "Microservices"
  - "Docker"
  - "Kubernetes"

featured_image: "/images/blog/fastapi-microservices.jpg"
featured_image_alt: "Microservices architecture diagram"

keywords:
  - "fastapi tutorial"
  - "python microservices"
  - "microservices architecture"

seo_title: "FastAPI Microservices: Complete Production Guide"
twitter_card: "summary_large_image"
og_type: "article"

related_posts:
  - "docker-compose-for-development"
  - "kubernetes-deployment-strategies"
---
```

## Validation Rules

### Build-Time Validation
- Hugo will fail to build if required fields are missing
- Invalid YAML syntax will cause build errors
- Invalid date formats will be rejected

### Content Quality Rules
- **Title**: Clear, descriptive, 10-100 characters
- **Description**: SEO-optimized, 50-160 characters (Google snippet length)
- **Excerpt**: Brief summary for listings, max 300 characters
- **Categories**: Maximum 3, use existing categories when possible
- **Tags**: Maximum 10, lowercase, hyphenated
- **Images**: Must exist in `/static/images/` directory
- **Dates**: Use RFC3339 format with timezone

### Netlify CMS Field Mapping

```yaml
# In admin/config.yml
collections:
  - name: "blog"
    label: "Blog Posts"
    folder: "content/blog/posts"
    create: true
    slug: "{{slug}}"
    fields:
      - {label: "Title", name: "title", widget: "string", required: true}
      - {label: "Slug", name: "slug", widget: "string", required: false}
      - {label: "Publish Date", name: "date", widget: "datetime", required: true}
      - {label: "Last Modified", name: "lastmod", widget: "datetime", required: false}
      - {label: "Draft", name: "draft", widget: "boolean", default: true}
      - {label: "Author", name: "author", widget: "string", required: true}
      - {label: "Description", name: "description", widget: "text", pattern: [".{50,160}", "Must be 50-160 characters"], required: true}
      - {label: "Excerpt", name: "excerpt", widget: "text", required: false}
      - {label: "Categories", name: "categories", widget: "list", max: 3, required: false}
      - {label: "Tags", name: "tags", widget: "list", max: 10, required: false}
      - {label: "Featured Image", name: "featured_image", widget: "image", required: false}
      - {label: "Image Alt Text", name: "featured_image_alt", widget: "string", required: false}
      - {label: "Body", name: "body", widget: "markdown", required: true}
```

## Output Contract (Generated HTML)

### Blog List Page (`/blog/`)

**URL**: `https://yoursite.com/blog/`

**HTML Structure**:
```html
<main class="blog-list">
  <header>
    <h1>Blog</h1>
    <p>Articles about software engineering</p>
  </header>
  
  <section class="posts">
    <article class="post-card">
      <img src="/images/blog/post-thumb.jpg" alt="Post image" loading="lazy">
      <div class="post-meta">
        <time datetime="2025-12-20">December 20, 2025</time>
        <span>8 min read</span>
      </div>
      <h2><a href="/blog/posts/post-slug/">Post Title</a></h2>
      <p class="excerpt">Post excerpt text...</p>
      <div class="tags">
        <a href="/tags/python/">#Python</a>
        <a href="/tags/fastapi/">#FastAPI</a>
      </div>
    </article>
    <!-- More post cards -->
  </section>
  
  <nav class="pagination">
    <a href="/blog/page/2/">Older Posts →</a>
  </nav>
</main>
```

### Individual Blog Post Page

**URL**: `https://yoursite.com/blog/posts/post-slug/`

**HTML Structure**:
```html
<article class="blog-post">
  <header>
    <img src="/images/blog/featured.jpg" alt="Featured image" class="featured-image">
    <div class="post-header">
      <div class="meta">
        <time datetime="2025-12-20">December 20, 2025</time>
        <span>8 min read</span>
        <span>Updated: December 21, 2025</span>
      </div>
      <h1>Post Title</h1>
      <p class="description">SEO description</p>
      <div class="author">By Your Name</div>
      <div class="categories">
        <a href="/categories/backend-development/">Backend Development</a>
      </div>
    </div>
  </header>
  
  <div class="post-content">
    <!-- Markdown content rendered to HTML -->
    <h2>Section Heading</h2>
    <p>Content...</p>
    <pre><code class="language-python">...</code></pre>
  </div>
  
  <footer class="post-footer">
    <div class="tags">
      <a href="/tags/python/">#Python</a>
      <a href="/tags/fastapi/">#FastAPI</a>
    </div>
    
    <div class="share-buttons">
      <a href="https://twitter.com/share?url=..." target="_blank">Tweet</a>
      <a href="https://linkedin.com/share?url=..." target="_blank">Share</a>
    </div>
    
    <nav class="post-navigation">
      <a href="/blog/posts/previous-post/">← Previous Post</a>
      <a href="/blog/posts/next-post/">Next Post →</a>
    </nav>
    
    <section class="related-posts">
      <h3>Related Posts</h3>
      <!-- Related post cards -->
    </section>
  </footer>
</article>
```

### RSS Feed (`/blog/index.xml`)

**URL**: `https://yoursite.com/blog/index.xml`

**XML Structure**:
```xml
<?xml version="1.0" encoding="utf-8" standalone="yes"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog - Your Name</title>
    <link>https://yoursite.com/blog/</link>
    <description>Software engineering articles</description>
    <language>en-us</language>
    <lastBuildDate>Fri, 20 Dec 2025 09:00:00 -0800</lastBuildDate>
    <atom:link href="https://yoursite.com/blog/index.xml" rel="self" type="application/rss+xml"/>
    <item>
      <title>Post Title</title>
      <link>https://yoursite.com/blog/posts/post-slug/</link>
      <pubDate>Fri, 20 Dec 2025 09:00:00 -0800</pubDate>
      <guid>https://yoursite.com/blog/posts/post-slug/</guid>
      <description><![CDATA[Post excerpt or full content]]></description>
    </item>
  </channel>
</rss>
```

## Performance Requirements

- **Page Load**: <2 seconds (SC-001: <5 sec)
- **Lighthouse Score**: 90+ (SC-004: 85+)
- **Image Size**: <200KB per blog image (SC-008: <500KB)
- **Code Highlighting**: Build-time (no client-side JS)
- **Reading Time**: Auto-calculated from word count

## Accessibility Requirements

- **Semantic HTML**: `<article>`, `<header>`, `<nav>`, `<time>`
- **ARIA labels**: For interactive elements
- **Alt text**: Required for all images
- **Contrast ratio**: 4.5:1 minimum (WCAG AA)
- **Keyboard navigation**: Full keyboard accessibility
- **Focus indicators**: Visible focus states
