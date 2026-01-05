# Stacombo Design Guidelines

## Design Approach
**Selected System:** Apple HIG-inspired minimalist approach
**Rationale:** Postage calculation utilities require clarity, efficiency, and trust. Apple's restraint and focus on content-first design ensures the tool feels professional and easy to use.

## Core Design Elements

### Typography Hierarchy
- **Headings:** SF Pro Display equivalents (system-ui fallback)
  - H1: 32px/40px, weight 700
  - H2: 24px/32px, weight 600
  - H3: 18px/24px, weight 600
- **Body:** 16px/24px, weight 400
- **Small/Labels:** 14px/20px, weight 500
- **Numbers/Data:** Tabular figures, weight 600 for emphasis

### Layout System
**Spacing Scale:** Tailwind units of 4, 6, 8, 12, 16 (p-4, m-6, gap-8, etc.)
- Mobile containers: px-4, py-6
- Desktop containers: px-8, py-12
- Section spacing: py-16 to py-24
- Card padding: p-6 to p-8
- Component gaps: gap-4 for compact, gap-6 for comfortable

### Component Library

**Splash Screen:**
- Full viewport centered design
- Australian stamp-inspired geometric pattern (faint, in background)
- App icon (128px) with subtle scale-in animation (0.3s)
- App name "Stacombo" below icon (H2 size)
- Loading indicator (minimal spinner, 24px)

**App Icon:**
- 1024x1024 base asset
- Rounded square with subtle gradient background
- Stylized stamp perforation edge on one corner
- Abstract "S" lettermark incorporating stamp motif
- Clean, recognizable at small sizes

**Navigation:**
- Fixed top bar (h-16) with app logo/name left, utility icons right
- Hamburger menu for mobile
- Desktop: horizontal nav with 4-5 primary sections
- Sticky behavior on scroll

**Calculator Interface (Primary Screen):**
- Card-based layout (rounded-2xl, subtle shadow)
- Input fields: Large touch targets (h-12), clear labels above
- Dropdown selectors: Custom styled with chevron icons
- Calculate button: Full-width on mobile, auto on desktop (px-12)
- Results card: Separate elevated card with large number display

**Results Display:**
- Grid layout: 2 columns on desktop (service type + price)
- Price emphasis: Large numerals (28px), currency symbol smaller
- Comparison view: Side-by-side cards with visual hierarchy
- Delivery time badges: Rounded-full, compact indicators

**Forms:**
- Floating labels pattern
- Input height: h-12
- Focus states: Border emphasis, no color shifts yet
- Error states: Border treatment + helper text below
- Success indicators: Checkmark icons

**Cards:**
- Base: rounded-xl, p-6
- Hover: Subtle lift (shadow transition)
- Service cards: Icon + title + description + price
- History cards: Date + details + amount in row layout

**Buttons:**
- Primary: h-12, px-8, rounded-lg, weight 600
- Secondary: Same dimensions, border treatment
- Icon buttons: Square (h-10 w-10), rounded-lg
- Buttons on images: backdrop-blur-md with semi-transparent background

**Data Tables:**
- Responsive: Cards on mobile, table on desktop
- Alternating row treatment for readability
- Sticky header on scroll
- Right-aligned numerical data

### Images

**Hero Section:** Yes - Large hero image
- **Image Description:** Professional photo of Australian postal service in action - mail sorting facility, parcels being handled, or delivery scene with warm natural lighting. Modern, clean photography style. Size: Full-width, 60vh on desktop, 50vh on mobile.
- **Placement:** Top of homepage/landing, below navigation
- **Content Overlay:** Centered text block with blurred-background button(s) for "Calculate Postage" CTA

**Supporting Images:**
- Service type icons: 64px illustrated icons for Express, Standard, International
- Trust indicators: Small partner logos (Australia Post association if applicable)
- Feature section: 400x300px photography showing package dimensions, weighing scale, mobile app usage

### Animations
**Minimal, purposeful only:**
- Splash screen: Icon scale-in (0.3s ease-out)
- Button interactions: Built-in hover/active states (no custom)
- Page transitions: Subtle fade (0.2s)
- Calculator results: Slide-up reveal (0.3s)
- No scroll-triggered animations

## Page Structure

**Landing/Marketing Page:**
1. Hero (with image + blurred-button CTA)
2. Quick Calculator Preview (embedded mini-form)
3. Key Features (3-column grid: Speed, Accuracy, Coverage)
4. How It Works (3-step process with icons)
5. Pricing Transparency section (comparison table)
6. Trust Indicators (partner logos, testimonials if available)
7. Final CTA section (dual-column: form + benefits list)
8. Footer (links, contact, social, Australian postal regulations link)

**App Interface:**
- Dashboard: Recent calculations + quick access calculator
- Full Calculator: Multi-step or single-page form with live validation
- History: Filterable table/cards of past calculations
- Settings/Profile: Clean form layout

## Quality Standards
- All interactive elements minimum 44x44px touch targets
- Consistent 4px border-radius on small elements, 8-12px on cards
- Maximum content width: 1200px, centered
- Generous whitespace between sections (py-16 minimum)
- Clear visual hierarchy through size and weight, not decoration
- Professional photography, never clipart or low-quality assets