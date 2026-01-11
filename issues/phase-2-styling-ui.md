# Phase 2: Styling & UI

**Labels**: `phase:2`, `type:feature`, `priority:medium`, `status:blocked`

**Depends On**: #1 (Phase 1: Core Counter Logic)

## Background

This phase transforms the functional but plain counter into a **modern, visually appealing** application. It addresses NFR1 (modern design), NFR2 (large readable number), and NFR4 (responsive design). After this phase, the app looks professional and works on mobile.

## User Story

As a **user**, I want **a modern, clean interface with easy-to-read numbers** so that **the app is pleasant to use on any device**.

## Acceptance Criteria

- [ ] AC1: Counter number is large and prominently displayed (min 48px font)
- [ ] AC2: Buttons are clearly visible and easy to tap on mobile
- [ ] AC3: App uses a cohesive color scheme (modern look)
- [ ] AC4: Layout is centered and balanced
- [ ] AC5: App is responsive - works on mobile (320px) to desktop (1920px)
- [ ] AC6: Buttons have hover/active states for feedback
- [ ] AC7: App has a title/header "Simple Counter"

## Use Cases

1. **Desktop User**
   - Given: User is on 1920x1080 screen
   - When: User views the app
   - Then: Counter is centered, readable, and visually appealing

2. **Mobile User**
   - Given: User is on iPhone (375px width)
   - When: User views the app
   - Then: Buttons are tap-friendly (min 44px touch targets)

3. **Visual Feedback**
   - Given: User is using the app
   - When: User hovers over a button
   - Then: Button changes appearance to indicate interactivity

## Implementation Details

- **Files**: 
  - `styles.css` - All styling rules
  - `index.html` - Add header element

- **CSS Architecture**:
  ```css
  /* CSS Custom Properties for theming */
  :root {
    --color-primary: #3b82f6;
    --color-primary-hover: #2563eb;
    --color-background: #f8fafc;
    --color-text: #1e293b;
    --color-counter: #0f172a;
    --font-size-counter: clamp(4rem, 15vw, 8rem);
  }

  /* Mobile-first responsive design */
  /* Base styles for mobile, media queries for larger screens */
  ```

- **Key Styling Decisions**:
  1. **Color Scheme**: Modern blue primary with neutral backgrounds
  2. **Typography**: System font stack for performance
  3. **Counter Size**: `clamp()` for fluid responsive sizing
  4. **Button Size**: Min 44x44px for touch targets (WCAG guideline)
  5. **Flexbox**: For centering and layout

- **Dependencies**: None (vanilla CSS)

- **Azure Resources**: None needed for this phase

## Technical Notes

- Use CSS custom properties (variables) for easy theme changes
- Mobile-first approach with `min-width` media queries
- Consider prefers-color-scheme for dark mode (optional enhancement)
- Use `clamp()` for fluid typography

## Testing Strategy

**Visual Testing**:
1. Open in Chrome DevTools responsive mode
2. Test at 320px (small mobile)
3. Test at 768px (tablet)
4. Test at 1920px (desktop)
5. Verify counter is readable at all sizes

**Interaction Testing**:
1. Hover over buttons - verify visual feedback
2. Click buttons - verify active state
3. Tap on mobile simulator - verify buttons are easy to tap

**Cross-Browser**:
- Test in Chrome, Firefox, Safari (if available)

## Deployment Notes

- Still local development only
- App is now demo-ready with professional appearance

## Unanswered Questions

- Dark mode support? (Can be added as future enhancement)
- Animation on counter change? (Can be added as future enhancement)

## Estimated Effort

1-2 hours
