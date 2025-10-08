# ROFIC Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from professional consulting firms (Deloitte, KPMG, McKinsey, Hatch) combined with government-ready aesthetics. The design emphasizes credibility, trust, and strategic sophistication through clean layouts, professional imagery, and restrained visual elements.

## Color Palette

**Primary Colors:**
- Navy: `220 70% 15%` (primary brand, headers, CTAs)
- Slate: `215 20% 40%` (body text, secondary elements)
- White: `0 0% 100%` (backgrounds, contrast)

**Accent Colors:**
- Gold: `45 80% 55%` (sparingly for highlights, borders, key callouts)
- Light Grey: `215 15% 95%` (section backgrounds, cards)
- Dark Navy: `220 80% 10%` (footer, deep contrast areas)

**Dark Mode** (if needed): Inverted with navy backgrounds, light text, reduced gold saturation

## Typography

**Font Families:**
- Primary: Inter (Google Fonts) - headlines, navigation, buttons
- Secondary: Lato (Google Fonts) - body text, descriptions

**Hierarchy:**
- H1: 3.5rem (56px), font-weight: 700, tracking tight
- H2: 2.5rem (40px), font-weight: 600
- H3: 1.75rem (28px), font-weight: 600
- Body: 1.125rem (18px), font-weight: 400, line-height: 1.7
- Small: 0.875rem (14px), font-weight: 400

## Layout System

**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32 for consistent rhythm
- Section padding: py-20 desktop, py-12 mobile
- Container: max-w-7xl with px-6
- Card spacing: p-8 desktop, p-6 mobile
- Grid gaps: gap-8 for card layouts

## Component Library

### Navigation
- Fixed header with white background, subtle shadow
- Logo left, navigation center, "Contact / Partnership Inquiry" button right (navy background, white text)
- Mobile: Hamburger menu with slide-in drawer

### Hero Section
- Full-width with high-resolution Northern Ontario landscape background (roads/landscapes, not construction)
- Dark overlay (40% opacity) for text readability
- Centered content with max-w-4xl
- Dual CTAs: "Partner With Us" (solid navy), "Learn More" (outline with blurred background)
- Height: 85vh

### Service Cards (Our Role)
- Grid: 3 columns desktop, 2 tablet, 1 mobile
- White background with subtle shadow on hover
- Gold accent border-top (2px)
- Icon placeholder at top (64px, navy circle background)
- Padding: p-8

### Partner Network Section
- 2-column layout: Left text block, Right grid of logos/cards
- Light grey background (215 15% 95%)
- Subtle animations on logo cards

### Why ROFIC Section
- Navy background with white text
- 2-column grid: Statistics/highlights left, credibility points right
- Gold accent numbers for key metrics

### Contact Form
- Clean, professional form layout
- Input fields: Organization, Project Type (dropdown), Message (textarea)
- Navy submit button with hover state
- Form max-width: max-w-2xl, centered

### Footer
- Dark navy background
- 3-column layout: Company info, Quick links, Contact details
- Social links with subtle gold hover states
- Copyright in small text

## Images

**Required Images:**
1. **Hero**: Full-width Northern Ontario landscape - preferably highway/road through forest or scenic vista (non-construction) - 1920x1080px minimum
2. **About Section**: Professional meeting room or strategic planning session - 800x600px
3. **Partner Network**: Abstract connections or handshake in professional setting - 600x400px
4. **Background Textures**: Subtle topographic map patterns for section dividers (optional, low opacity)

**Image Treatment:**
- All images: Professional color grading, slightly desaturated for sophistication
- Hero: Dark overlay for text contrast
- Section images: Rounded corners (8px) with subtle shadows

## Animations

**Minimal, Professional Animations:**
- Fade-in on scroll for section content (duration: 0.6s)
- Subtle hover lift on cards (translateY: -4px)
- Button hover: Slight opacity change (0.9)
- No parallax, no complex scroll-driven effects

## Accessibility

- WCAG AA contrast ratios maintained
- Focus states: 2px gold outline
- Semantic HTML structure
- Alt text for all images
- Keyboard navigation support