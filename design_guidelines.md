# MacroMate Design Guidelines

## Design Approach

**Hybrid Utility-First Approach**: Drawing inspiration from modern health tracking apps (MyFitnessPal, Cronometer) combined with clean productivity tools (Linear, Notion). Focus on data clarity, quick scanning, and effortless interaction.

## Typography System

**Font Families**:
- Primary: Inter (Google Fonts) - for UI elements, labels, numbers
- Secondary: DM Sans (Google Fonts) - for headings and emphasis

**Type Scale**:
- Hero/Page Titles: text-4xl to text-5xl, font-bold
- Section Headings: text-2xl to text-3xl, font-semibold
- Card Titles: text-lg, font-semibold
- Body Text: text-base, font-normal
- Labels/Metadata: text-sm, font-medium
- Macro Numbers (large): text-3xl to text-4xl, font-bold (tabular-nums for alignment)
- Small Stats: text-xs to text-sm, font-medium

## Layout & Spacing System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, and 16
- Component padding: p-4 to p-6
- Section spacing: py-12 to py-16
- Card gaps: gap-4 to gap-6
- Element margins: mb-2, mb-4, mb-8

**Grid Systems**:
- Food search results: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Macro stats: grid-cols-2 md:grid-cols-4 gap-4
- Suggestion categories: grid-cols-1 md:grid-cols-2 gap-6
- Dashboard widgets: grid-cols-1 lg:grid-cols-2 xl:grid-cols-3

**Container Strategy**:
- Main content: max-w-7xl mx-auto px-4
- Forms and inputs: max-w-2xl
- Dashboard: full-width with internal max-w-7xl

## Component Library

### Navigation
- Fixed top navigation with subtle shadow
- Logo left, nav links center, user profile/settings right
- Mobile: Hamburger menu with slide-out drawer
- Height: h-16 with px-6 padding

### Cards (Primary UI Pattern)
- Rounded corners: rounded-xl
- Padding: p-6
- Shadow: shadow-sm with hover:shadow-md transition
- Border: border with subtle transparency
- Spacing between cards: gap-6

### Food Search Interface
- Large search bar: h-12 to h-14, rounded-lg
- Auto-suggestion dropdown: max-h-96 overflow-y-auto
- Food item cards with macro preview (horizontal layout on desktop)
- Quick-add button prominently placed

### Macro Display Cards
- Large number display with unit label
- Icon representing macro type (use Heroicons)
- Progress ring or linear progress bar
- Current/Target ratio clearly visible
- Grid layout: 2 columns mobile, 4 columns desktop

### Progress Bars
- Height: h-3 for standard, h-4 for emphasis
- Rounded: rounded-full
- Animated fill with smooth transitions
- Percentage label positioned above or inline
- Multi-segment for macro breakdown

### Input Forms
- Input fields: h-12, rounded-lg, px-4
- Number inputs with increment/decrement buttons
- Clear focus states with ring effect
- Inline validation feedback
- Label above input: text-sm font-medium mb-2

### Buttons
- Primary CTA: h-11 to h-12, px-6, rounded-lg, font-medium
- Secondary: outlined variant with border-2
- Icon buttons: w-10 h-10, rounded-lg
- Hover states with subtle scale: hover:scale-105 transition

### Charts & Data Visualization
- Pie chart for macro distribution: 300px to 400px diameter
- Use Chart.js with smooth animations
- Legend positioned below or right
- Tooltips with detailed breakdown

### Suggestion Cards
- Category headers with icon
- Food items in vertical list within card
- Each item shows: name, serving size, key macro highlight
- "Add to meal" button per item
- Categorized tabs: High Protein | Low Carb | High Fiber | Balanced

### Goals & Plans Section
- Goal cards with large icons
- Pre-defined templates (Weight Loss, Muscle Gain, Maintenance)
- Selectable cards with active state
- Generated meal plan in timeline/schedule format
- Save/Export buttons prominently placed

### Dashboard Layout
- Summary cards at top (Today's Progress)
- Macro distribution pie chart
- Weekly/monthly trends (line charts)
- Recent meals list
- Quick actions panel

## Images

**Hero Section** (Home Page):
- Large hero image showcasing fresh, vibrant food ingredients (fruits, vegetables, protein sources arranged aesthetically)
- Dimensions: Full viewport width, 60vh to 70vh height
- Overlay: Semi-transparent gradient for text readability
- Text overlaid: Hero title, tagline, primary CTA button
- CTA button: Blurred background (backdrop-blur-md), no hover color changes

**Supporting Images**:
- Features section: Small icon illustrations (use SVG icons from Heroicons)
- Goals cards: Food category images (optional, can use icons instead)
- Dashboard: No additional images, focus on data clarity

## Responsive Behavior

**Mobile (< 768px)**:
- Single column layouts
- Stacked navigation
- Full-width cards
- Simplified chart displays
- Bottom navigation for quick access

**Tablet (768px - 1024px)**:
- 2-column grids for most sections
- Expanded navigation visible
- Side-by-side forms and previews

**Desktop (> 1024px)**:
- Full multi-column layouts
- Side panel for quick actions
- Expanded chart visualizations
- Hover states active

## Accessibility & Polish

- All interactive elements: min-h-11 (44px touch target)
- Focus indicators: ring-2 ring-offset-2
- High contrast ratios for all text
- Keyboard navigation throughout
- ARIA labels for icons and controls
- Smooth transitions: transition-all duration-200

## Animation Strategy

**Minimal & Purposeful**:
- Progress bar fills: smooth transition over 0.5s
- Card hover: subtle scale and shadow
- Page transitions: fade-in opacity
- Chart animations: on initial load only
- Avoid distracting scroll animations

## Special Considerations

- **Tabular Numbers**: Use tabular-nums for all macro values to maintain alignment
- **Loading States**: Skeleton screens for food search results
- **Empty States**: Friendly illustrations with clear CTAs when no data
- **Error Handling**: Inline error messages with icons, non-intrusive
- **Micro-interactions**: Checkmarks on goal completion, success toasts for saved items