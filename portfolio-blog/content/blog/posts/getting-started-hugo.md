---
title: "Getting Started with Hugo Static Site Generator"
date: 2024-12-15
draft: false
description: "A beginner's guide to building fast, modern websites with Hugo"
categories: ["Web Development", "Tutorial"]
tags: ["Hugo", "Static Sites", "JAMstack", "Go"]
image: "/images/blog/hugo-tutorial.jpg"
---

Hugo is one of the fastest static site generators available today. Built with Go, it can build thousands of pages in seconds, making it perfect for blogs, portfolios, and documentation sites.

## Why Choose Hugo?

Here are the key reasons I chose Hugo for my portfolio:

1. **Blazing Fast Build Times** - Hugo builds sites in milliseconds, not seconds
2. **No Dependencies** - Single binary with no npm/Python/Ruby dependencies
3. **Built-in Features** - Syntax highlighting, image processing, RSS feeds
4. **Flexibility** - Complete control over HTML templates and structure

## Installation

Installing Hugo is straightforward on any platform:

```bash
# macOS
brew install hugo

# Windows
choco install hugo-extended

# Linux
snap install hugo
```

## Creating Your First Site

Once installed, create a new site with:

```bash
hugo new site my-awesome-site --format yaml
cd my-awesome-site
```

This creates the basic directory structure:

```
my-awesome-site/
├── archetypes/    # Content templates
├── content/       # Your markdown files
├── layouts/       # HTML templates
├── static/        # Images, CSS, JS
└── hugo.yaml      # Configuration
```

## Adding Content

Create your first blog post:

```bash
hugo new blog/my-first-post.md
```

This generates a markdown file with front matter:

```yaml
---
title: "My First Post"
date: 2024-12-15
draft: true
---

Write your content here using Markdown!
```

## Running the Development Server

Start the local server to preview your site:

```bash
hugo server -D
```

Visit `http://localhost:1313` to see your site live. Hugo automatically reloads when you save changes!

## Building for Production

When ready to deploy:

```bash
hugo --minify
```

This generates static HTML files in the `public/` directory, ready to deploy to any hosting provider.

## Key Features

### Syntax Highlighting

Hugo includes Chroma for syntax highlighting. Just use fenced code blocks:

```python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print(fibonacci(10))
```

### Image Processing

Hugo can resize and optimize images automatically:

```go-html-template
{{ $img := resources.Get "images/photo.jpg" }}
{{ $resized := $img.Resize "800x" }}
<img src="{{ $resized.RelPermalink }}" alt="Photo">
```

### Taxonomies

Organize content with categories and tags defined in front matter:

```yaml
categories: ["Web Development"]
tags: ["Hugo", "Static Sites"]
```

## Conclusion

Hugo is an excellent choice for static sites. Its speed, simplicity, and powerful features make it my go-to tool for building modern websites. Give it a try!

## Resources

- [Official Hugo Documentation](https://gohugo.io/documentation/)
- [Hugo Themes](https://themes.gohugo.io/)
- [Hugo Discourse Forum](https://discourse.gohugo.io/)

Happy building! 🚀
