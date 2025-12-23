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

### Quick Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy)

**Automatic Setup:**
1. Click the "Deploy to Netlify" button above
2. Connect your GitHub account
3. Netlify will automatically:
   - Fork this repository
   - Configure build settings from `netlify.toml`
   - Deploy your site
4. Your site will be live at `https://[random-name].netlify.app`

### Manual Netlify Deployment

1. **Connect Repository**
   - Log in to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your Git provider and select this repository

2. **Configure Build Settings**
   - Build command: `hugo --gc --minify`
   - Publish directory: `public`
   - Build environment variables:
     ```
     HUGO_VERSION=0.153.1
     HUGO_ENV=production
     HUGO_ENABLEGITINFO=true
     ```

3. **Deploy**
   - Click "Deploy site"
   - Netlify will build and deploy automatically
   - Site will be available at `https://[your-site].netlify.app`

### Custom Domain Setup

1. **Add Domain in Netlify**
   - Go to Site settings → Domain management
   - Click "Add custom domain"
   - Enter your domain name (e.g., `yourname.com`)

2. **Configure DNS**
   - Option A: Use Netlify DNS (recommended)
     - Update nameservers at your domain registrar
     - Netlify manages all DNS records
   
   - Option B: External DNS
     - Add CNAME record: `www` → `[your-site].netlify.app`
     - Add A record: `@` → `75.2.60.5` (Netlify load balancer)

3. **Enable HTTPS**
   - Netlify automatically provisions SSL certificate
   - Force HTTPS redirect in Site settings → HTTPS

### Vercel Deployment

1. **Import Project**
   - Log in to [Vercel](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your Git repository

2. **Configure**
   - Framework Preset: `Hugo`
   - Build Command: `hugo --gc --minify`
   - Output Directory: `public`
   - Install Command: `yum install hugo` (or leave auto-detect)

3. **Environment Variables**
   ```
   HUGO_VERSION=0.153.1
   ```

4. **Deploy**
   - Click "Deploy"
   - Site available at `https://[project-name].vercel.app`

### GitHub Pages (Alternative)

Create `.github/workflows/gh-pages.yml`:

```yaml
name: Deploy Hugo site to Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
        with:
          submodules: recursive

      - name: Setup Hugo
        uses: peaceiris/actions-hugo@v2
        with:
          hugo-version: '0.153.1'
          extended: true

      - name: Build
        run: hugo --minify

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v2
        with:
          path: ./public

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v2
```

Enable GitHub Pages in repository settings → Pages → Source: GitHub Actions

## Live Site URL

Once deployed, update this section with your live site URL:

🌐 **Live Site**: https://your-domain.com

## Post-Deployment Checklist

- [ ] Verify homepage loads correctly
- [ ] Test blog posts display and navigation works
- [ ] Test portfolio projects display correctly
- [ ] Verify search functionality works
- [ ] Check social media sharing (Open Graph/Twitter Cards)
- [ ] Test mobile responsiveness
- [ ] Run Lighthouse audit (target: 85+ score)
- [ ] Verify 404 page works
- [ ] Test all external links open correctly
- [ ] Confirm HTTPS is enabled and forced

## Continuous Deployment

Both Netlify and Vercel provide automatic deployments:

- **Production**: Automatic deployment on push to `main` branch
- **Preview Deployments**: Automatic preview for pull requests
- **Branch Deployments**: Deploy specific branches for testing

## Performance Monitoring

- **Netlify Analytics**: Enable in Site settings → Analytics
- **Vercel Analytics**: Automatically available in dashboard
- **Google Search Console**: Submit sitemap at `/sitemap.xml`
- **Lighthouse CI**: Automated performance testing on PRs (see `.github/workflows/lighthouse-ci.yml`)

## Troubleshooting

### Build Fails

1. Check Hugo version matches `HUGO_VERSION` environment variable
2. Verify theme submodule is initialized: `git submodule update --init --recursive`
3. Check build logs for syntax errors in templates

### Blank Page After Deployment

1. Verify `baseURL` in `hugo.yaml` matches your deployed domain
2. Check browser console for JavaScript errors
3. Ensure all links are relative or use Hugo's `absURL` function

### Search Not Working

1. Verify `/index.json` is generated (check `/index.json` URL)
2. Check browser console for Fuse.js loading errors
3. Ensure Content-Security-Policy allows CDN in `netlify.toml`

### Images Not Loading

1. Check images are in `static/images/` directory
2. Verify image paths in markdown start with `/images/`
3. Check browser network tab for 404 errors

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
