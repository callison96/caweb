---
title: "Docker Best Practices for Production Deployments"
date: 2024-10-12
draft: false
description: "Essential Docker best practices and patterns for building secure, efficient production containers"
categories: ["DevOps", "Tutorial"]
tags: ["Docker", "Containers", "DevOps", "Security", "Production"]
image: "/images/blog/docker-best-practices.jpg"
---

After years of deploying containerized applications to production, I've learned that building Docker images is easy - building *good* Docker images requires discipline and best practices.

## Multi-Stage Builds

Always use multi-stage builds to keep final images small:

```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

This pattern:
- Keeps build tools out of production image
- Reduces image size by 60-80%
- Minimizes attack surface

## Use Specific Tags

Never use `latest` in production:

```dockerfile
# ❌ Bad - unpredictable
FROM python:latest

# ✅ Good - reproducible
FROM python:3.11.6-slim-bullseye
```

Specific tags ensure:
- Reproducible builds
- Predictable behavior
- Easier rollbacks

## Optimize Layer Caching

Order Dockerfile instructions from least to most frequently changed:

```dockerfile
FROM python:3.11-slim

# System dependencies (rarely change)
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Python dependencies (change occasionally)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Application code (changes frequently)
COPY . .

CMD ["python", "app.py"]
```

This maximizes cache hits during development.

## Security Best Practices

### 1. Run as Non-Root User

```dockerfile
FROM node:18-alpine

# Create app user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app
COPY --chown=appuser:appgroup . .

USER appuser
CMD ["node", "server.js"]
```

### 2. Scan for Vulnerabilities

```bash
# Use Docker Scout or Trivy
docker scout cves my-image:latest
trivy image my-image:latest
```

### 3. Use Secrets Management

```bash
# Don't bake secrets into images
# Use Docker secrets or environment variables
docker run -e DATABASE_URL=secret my-app
```

## Image Size Optimization

### Choose Minimal Base Images

```dockerfile
# 900MB - avoid unless necessary
FROM node:18

# 170MB - good for most cases  
FROM node:18-slim

# 125MB - best for production
FROM node:18-alpine
```

### Clean Up in Same Layer

```dockerfile
RUN apt-get update && \
    apt-get install -y curl && \
    curl -O https://example.com/file && \
    apt-get remove -y curl && \
    apt-get autoremove -y && \
    rm -rf /var/lib/apt/lists/*
```

Each RUN creates a layer - combine commands to minimize layers.

## .dockerignore File

Always include a `.dockerignore`:

```
node_modules
npm-debug.log
.git
.gitignore
.env
*.md
.vscode
.idea
coverage
*.test.js
```

This prevents unnecessary files from bloating your image.

## Health Checks

Add health checks for orchestrators:

```dockerfile
HEALTHCHECK --interval=30s --timeout=3s \
  CMD curl -f http://localhost:3000/health || exit 1
```

## Environment-Specific Builds

Use build arguments for configuration:

```dockerfile
ARG NODE_ENV=production
ENV NODE_ENV=$NODE_ENV

RUN if [ "$NODE_ENV" = "development" ]; then \
      npm install; \
    else \
      npm ci --only=production; \
    fi
```

Build with:

```bash
# Production
docker build -t app:prod .

# Development
docker build --build-arg NODE_ENV=development -t app:dev .
```

## Docker Compose for Local Development

Use docker-compose.yml for local environments:

```yaml
version: '3.8'

services:
  web:
    build:
      context: .
      dockerfile: Dockerfile.dev
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development
    depends_on:
      - postgres

  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_PASSWORD: dev_password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## Monitoring and Logging

Configure proper logging:

```dockerfile
# Forward logs to Docker daemon
RUN ln -sf /dev/stdout /var/log/nginx/access.log && \
    ln -sf /dev/stderr /var/log/nginx/error.log
```

## Testing Your Images

```bash
# Check image size
docker images my-app:latest

# Inspect layers
docker history my-app:latest

# Run security scan
docker scan my-app:latest

# Test locally
docker run -p 8000:8000 my-app:latest
```

## Production Checklist

- [ ] Use multi-stage builds
- [ ] Run as non-root user
- [ ] Pin all base image versions
- [ ] Scan for vulnerabilities
- [ ] Add health checks
- [ ] Optimize layer caching
- [ ] Include .dockerignore
- [ ] Keep images under 500MB
- [ ] Document all ENV variables
- [ ] Test in staging environment

## Conclusion

Following these Docker best practices will result in:
- Faster builds (better caching)
- Smaller images (reduced costs)
- More secure containers (reduced attack surface)
- Better reliability (reproducible builds)

Invest time in your Dockerfiles - it pays dividends in production! 🐳
