# CSS Architecture

This directory contains modular CSS files for better organization and maintainability.

## File Structure

```
css/
├── main.css          # Main entry point - imports all modules
├── base.css          # Variables, resets, typography
├── layout.css        # Header, navigation, footer
├── components.css    # Reusable UI elements (buttons, badges, tags)
├── profile.css       # CV homepage styles
├── blog.css          # Blog list and single post
├── portfolio.css     # Portfolio list and single project
├── search.css        # Search functionality
└── responsive.css    # Media queries for all breakpoints
```

## Import Order

The CSS modules are imported in this specific order in `main.css`:

1. **base.css** - CSS variables and foundational styles
2. **layout.css** - Page structure (header, nav, footer)
3. **components.css** - Reusable UI components
4. **profile.css** - Profile/CV page specific styles
5. **blog.css** - Blog section styles
6. **portfolio.css** - Portfolio section styles
7. **search.css** - Search overlay and results
8. **responsive.css** - All media queries (mobile, tablet, desktop)

## Guidelines

- **Variables**: All CSS variables are defined in `base.css`
- **Mobile First**: Base styles target mobile (375px+), responsive.css adds tablet/desktop
- **Component Reuse**: Shared components go in `components.css`
- **Section Isolation**: Each major section (profile, blog, portfolio) has its own file
- **Media Queries**: All breakpoints consolidated in `responsive.css`

## Breakpoints

- **Mobile**: Default (375px+)
- **Tablet**: 768px+
- **Desktop**: 1024px+

## Migration Notes

The original `custom.css` (1538 lines) has been split into 8 focused modules:
- `base.css` (42 lines)
- `layout.css` (171 lines)
- `components.css` (215 lines)
- `profile.css` (132 lines)
- `blog.css` (261 lines)
- `portfolio.css` (263 lines)
- `search.css` (135 lines)
- `responsive.css` (114 lines)

Original file backed up as `custom.css.backup`.
