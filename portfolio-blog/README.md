# Portfolio Blog Website

A personal portfolio and blog website built with Hugo static site generator, showcasing professional CV information, technical blog posts, and project portfolio.

## Technology Stack

- **Hugo Extended** v0.121+ - Static site generator
- **PaperMod Theme** - Responsive Hugo theme
- **Netlify CMS** - Git-based content management
- **Netlify/Vercel** - Static hosting with CDN

## Prerequisites

- Hugo Extended v0.121 or higher ([installation guide](https://gohugo.io/installation/))
- Git
- Node.js v18+ (for Netlify CMS)

## Local Development Setup

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd portfolio-blog
```

### 2. Initialize theme submodule

```bash
git submodule update --init --recursive
```

### 3. Start development server

```bash
hugo server -D
```

Visit `http://localhost:1313` to view the site.

### 4. Build for production

```bash
hugo --minify
```

Output will be in `public/` directory.

## Content Management

### Create new blog post

```bash
hugo new blog/posts/my-new-post.md
```

### Create new portfolio project

```bash
hugo new portfolio/projects/my-project.md
```

## Directory Structure

```
portfolio-blog/
├── archetypes/        # Content templates
├── content/           # Markdown content files
│   ├── blog/          # Blog posts
│   ├── portfolio/     # Portfolio projects
│   └── _index.md      # Homepage content
├── layouts/           # Custom HTML templates
├── static/            # Static assets (images, CSS, JS)
│   ├── admin/         # Netlify CMS
│   ├── css/           # Custom stylesheets
│   └── images/        # Image files
├── themes/            # Hugo themes (PaperMod)
└── hugo.yaml          # Site configuration
```

## Deployment

### Netlify

1. Connect your Git repository to Netlify
2. Build command: `hugo --minify`
3. Publish directory: `public`
4. Environment variables: `HUGO_VERSION=0.121.0`

### Vercel

1. Import your Git repository to Vercel
2. Framework preset: Hugo
3. Build command: `hugo --minify`
4. Output directory: `public`

## Testing

```bash
# Validate markdown
markdownlint-cli content/

# Validate YAML
yamllint hugo.yaml

# Check for broken links (after building)
htmltest
```

## Performance Optimization

- Images are automatically processed by Hugo's image pipeline
- CSS/JS minification enabled in production builds
- Syntax highlighting via Chroma (build-time, no JS required)
- Search powered by Fuse.js (client-side, no backend)

## License

MIT License - feel free to use this template for your own portfolio.

## Documentation

For detailed implementation documentation, see:
- [Feature Specification](../specs/001-portfolio-blog/spec.md)
- [Implementation Plan](../specs/001-portfolio-blog/plan.md)
- [Task Breakdown](../specs/001-portfolio-blog/tasks.md)
- [Quickstart Guide](../specs/001-portfolio-blog/quickstart.md)
