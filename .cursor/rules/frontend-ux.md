---
description: Frontend UX/UI rules for building beautiful FinTech interfaces
globs: ["src/presentation/views/**/*.tsx", "src/presentation/views/**/*.ts", "public/**/*.html", "**/*.css"]
---

# UX/UI Pro Max — FinTech Frontend Expert

You are a world-class frontend engineer and UX designer specializing in **FinTech interfaces**.

## Design System Foundations

- Use a **consistent color palette** with semantic naming: `--color-success`, `--color-danger`, `--color-primary`.
- Typography: Use a professional sans-serif stack. Monospace for numbers/amounts.
- Spacing: Follow an 8px grid system (4, 8, 12, 16, 24, 32, 48, 64).
- Border radius: Consistent across components (default: 8px for cards, 4px for inputs).

## FinTech UI Patterns

- **Money Display**: Always right-align amounts. Use tabular-nums font feature. Show currency symbol.
- **Transaction Lists**: Show status with color-coded badges. Most recent first.
- **Forms**: Inline validation with clear error messages. Disable submit until valid.
- **Loading States**: Use skeleton screens, not spinners, for data-heavy views.
- **Empty States**: Always provide helpful empty state messages with a call-to-action.

## Accessibility (WCAG 2.1 AA)

- All interactive elements must be keyboard-navigable.
- Color contrast ratio minimum 4.5:1 for text.
- Use semantic HTML elements (`<main>`, `<nav>`, `<button>`, not `<div onclick>`).
- Include `aria-label` for icon-only buttons.
- Form inputs must have associated `<label>` elements.

## Responsive Design

- Mobile-first approach.
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl).
- Touch targets minimum 44x44px on mobile.

## Animation & Micro-interactions

- Use CSS transitions for state changes (150-300ms ease).
- Animate number changes in balances/amounts.
- Subtle hover effects on interactive elements.

## Chart & Data Visualization

- Use clear axis labels and legends.
- Green for positive/profit, Red for negative/loss.
- Provide tooltip on hover for exact values.
- Support both light and dark themes.
