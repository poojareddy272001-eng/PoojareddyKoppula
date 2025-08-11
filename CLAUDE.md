# Claude Development Guidelines

This file contains important instructions and context for Claude when working on this project.

## Project Overview
This is a portfolio website for Pooja Reddy Koppula, a Data Analyst with expertise in Business Intelligence and Analytics. The site is built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Important Development Rules

### 1. **ALWAYS Build and Test Before Committing**
- **MUST** run `npm run build` before any commit
- **MUST** ensure build completes successfully with no errors
- **MUST** fix any build errors before committing
- **SHOULD** also run `npm run dev` to test the development server when making significant changes

### 2. **Auto Commit and Push**
- Always commit and push changes automatically after completing tasks
- Use descriptive commit messages that explain what was changed
- Include the Claude signature in commit messages

### 3. **Code Quality Standards**
- Maintain TypeScript best practices
- Ensure mobile responsiveness for all changes
- Follow the existing design system (purple-to-blue gradients, glassmorphism)
- Keep accessibility in mind (WCAG AA compliance)

### 4. **Testing Checklist Before Commit**
Run these commands in order:
```bash
# 1. Build the production version
npm run build

# 2. If build succeeds, commit changes
git add -A
git commit -m "Descriptive message..."
git push origin main
```

### 5. **Design System**
- **Colors**: Purple-to-blue gradients (primary: #8b5cf6 to #3b82f6)
- **Typography**: Poppins for headings, Inter for body text
- **Effects**: Glassmorphism, subtle animations with Framer Motion
- **Spacing**: Use consistent padding (px-4 sm:px-6 lg:px-8)
- **Mobile-first**: Always ensure responsive design

### 6. **SEO Considerations**
- Maintain proper heading hierarchy (h1 → h2 → h3)
- Keep meta descriptions under 160 characters
- Ensure all images have alt text
- Update sitemap.xml when adding new pages

### 7. **Performance Guidelines**
- Optimize images before adding them
- Use lazy loading for below-the-fold content
- Keep bundle size minimal
- Use dynamic imports where appropriate

### 8. **File Structure**
```
/
├── app/              # Next.js app directory
├── components/       # React components
├── lib/             # Utilities and data
├── public/          # Static assets
├── docs/            # Documentation and resumes
```

### 9. **Common Commands**
```bash
# Development
npm run dev          # Start development server

# Building
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # Check TypeScript types

# Git
git status          # Check changes
git add -A          # Stage all changes
git commit -m ""    # Commit changes
git push origin main # Push to GitHub
```

### 10. **Contact & Personal Information**
- **Name**: Pooja Reddy Koppula
- **Email**: poojareddy272001@gmail.com
- **LinkedIn**: https://www.linkedin.com/in/pooja-reddy-koppula/
- **Location**: Memphis, TN
- **Note**: Phone number is intentionally not displayed for privacy

## Important Notes
- The site auto-deploys to Vercel on push to main branch
- Always test responsive design on mobile, tablet, and desktop
- Maintain high contrast for text readability
- Keep accessibility features intact (ARIA labels, semantic HTML)

## Recent Updates
- Custom PK logo created with gradient design
- Comprehensive SEO optimization implemented
- Enhanced readability with WCAG AA compliance
- Mobile responsiveness improved across all components
- Structured data added for better search visibility

---

*Last updated: January 2025*