# Simple Counter App - Implementation Plan

## Overview

This implementation plan breaks down the Simple Counter App into **5 independent, testable, and deployable phases** following INVEST principles. Each phase delivers standalone value and can be verified before proceeding to the next.

**Target**: A vanilla HTML/CSS/JS counter app hosted on Azure Static Web Apps (Free tier)

**Total Estimated Effort**: 4-6 hours across all phases

## Phase Summary

| Phase | Title | Depends On | Estimated Effort | Key Deliverable |
|-------|-------|------------|------------------|-----------------|
| 0 | Project Setup | None | 30 min | Repo structure, basic HTML |
| 1 | Core Counter Logic | Phase 0 | 1-2 hours | Working +/- buttons |
| 2 | Styling & UI | Phase 1 | 1-2 hours | Modern, responsive design |
| 3 | Persistence | Phase 2 | 30-45 min | localStorage integration |
| 4 | Azure Deployment | Phase 3 | 1-2 hours | Live on Azure SWA |

## Detailed Phases

---

## Phase 0: Project Setup

### Background
This foundational phase creates the repository structure and basic HTML skeleton. It establishes the project foundation that all subsequent phases build upon. Even at this minimal stage, the page can be opened in a browser to verify the structure works.

### User Story
As a **developer**, I want **a properly structured project with basic HTML** so that **I have a foundation to build the counter functionality**.

### Acceptance Criteria
- [ ] AC1: Project folder contains `index.html`, `styles.css`, and `app.js` files
- [ ] AC2: `index.html` includes proper HTML5 doctype and semantic structure
- [ ] AC3: CSS and JS files are linked in the HTML
- [ ] AC4: Opening `index.html` in a browser shows a blank page with no console errors
- [ ] AC5: Page title is "Simple Counter"

### Use Cases
1. **Developer opens project**: Developer can open `index.html` directly in browser
2. **Files are linked correctly**: Browser dev tools show CSS and JS files loaded without 404s

### Implementation Details

#### Files/Components
- [`index.html`](simple-counter-app/index.html) - Main HTML page with semantic structure
- [`styles.css`](simple-counter-app/styles.css) - Empty CSS file (placeholder)
- [`app.js`](simple-counter-app/app.js) - Empty JS file (placeholder)

#### File Structure
```
simple-counter-app/
├── index.html
├── styles.css
├── app.js
└── requirements.md (existing)
```

#### Dependencies
- None (vanilla HTML/CSS/JS)

#### Azure Resources
- None needed for this phase

#### Technical Notes
- Use HTML5 semantic elements (`<main>`, `<section>`)
- Include viewport meta tag for mobile responsiveness
- Add placeholder elements for counter display and buttons

### Testing Strategy
- **Manual Verification**: Open `index.html` in browser, check for:
  - No console errors
  - Page title displays correctly
  - Network tab shows CSS/JS files loaded

### Deployment Notes
- Not deployed to Azure yet - local development only
- Can use VS Code Live Server extension for local testing

### Unanswered Questions
- [ ] None - this phase is straightforward

---

## Phase 1: Core Counter Logic

### Background
This phase implements the core JavaScript functionality: displaying a counter value and responding to increment/decrement/reset button clicks. The UI will be minimal (browser default styles) but fully functional. This delivers the first **user-visible value** - a working counter.

### User Story
As a **user**, I want **to click buttons to increment, decrement, and reset a counter** so that **I can count things**.

### Acceptance Criteria
- [ ] AC1: Counter displays initial value of 0
- [ ] AC2: Clicking "+" button increases counter by 1
- [ ] AC3: Clicking "-" button decreases counter by 1
- [ ] AC4: Clicking "Reset" button sets counter to 0
- [ ] AC5: Counter can go negative (e.g., -1, -5)
- [ ] AC6: Counter updates immediately on button click (no page refresh)

### Use Cases
1. **Increment Counter (UC1)**: User clicks "+" → counter increases from 5 to 6
2. **Decrement Counter (UC2)**: User clicks "-" → counter decreases from 5 to 4
3. **Reset Counter (UC3)**: User clicks "Reset" → counter goes from 42 to 0
4. **Negative Numbers**: User clicks "-" when counter is 0 → counter shows -1

### Implementation Details

#### Files/Components
- [`index.html`](simple-counter-app/index.html:1) - Add counter display and button elements
- [`app.js`](simple-counter-app/app.js:1) - Counter state and event handlers

#### HTML Structure
```html
<main>
  <section class="counter-container">
    <div id="counter-display">0</div>
    <div class="button-group">
      <button id="decrement-btn">-</button>
      <button id="reset-btn">Reset</button>
      <button id="increment-btn">+</button>
    </div>
  </section>
</main>
```

#### JavaScript Logic
```javascript
// State
let count = 0;

// DOM elements
const display = document.getElementById('counter-display');
const incrementBtn = document.getElementById('increment-btn');
const decrementBtn = document.getElementById('decrement-btn');
const resetBtn = document.getElementById('reset-btn');

// Functions
function updateDisplay() { display.textContent = count; }
function increment() { count++; updateDisplay(); }
function decrement() { count--; updateDisplay(); }
function reset() { count = 0; updateDisplay(); }

// Event listeners
incrementBtn.addEventListener('click', increment);
decrementBtn.addEventListener('click', decrement);
resetBtn.addEventListener('click', reset);
```

#### Dependencies
- None (vanilla JavaScript)

#### Azure Resources
- None needed for this phase

#### Technical Notes
- Keep JavaScript modular for easy testing
- Use `const`/`let` (ES6+)
- Consider adding `aria-label` attributes for accessibility

### Testing Strategy
- **Manual Testing**:
  1. Open `index.html` in browser
  2. Verify initial display shows 0
  3. Click "+" 5 times → verify shows 5
  4. Click "-" 3 times → verify shows 2
  5. Click "Reset" → verify shows 0
  6. Click "-" 3 times → verify shows -3 (negative works)

- **Console Testing**:
  ```javascript
  // In browser console, verify functions are accessible
  increment(); // Should update display
  console.log(count); // Should show current value
  ```

### Deployment Notes
- Still local development only
- Functional app can be demonstrated by opening HTML file directly

### Unanswered Questions
- [ ] Should button clicks have any feedback (visual/audio)? (Deferred to Phase 2)

---

## Phase 2: Styling & UI

### Background
This phase transforms the functional but plain counter into a **modern, visually appealing** application. It addresses NFR1 (modern design), NFR2 (large readable number), and NFR4 (responsive design). After this phase, the app looks professional and works on mobile.

### User Story
As a **user**, I want **a modern, clean interface with easy-to-read numbers** so that **the app is pleasant to use on any device**.

### Acceptance Criteria
- [ ] AC1: Counter number is large and prominently displayed (min 48px font)
- [ ] AC2: Buttons are clearly visible and easy to tap on mobile
- [ ] AC3: App uses a cohesive color scheme (modern look)
- [ ] AC4: Layout is centered and balanced
- [ ] AC5: App is responsive - works on mobile (320px) to desktop (1920px)
- [ ] AC6: Buttons have hover/active states for feedback
- [ ] AC7: App has a title/header "Simple Counter"

### Use Cases
1. **Desktop User**: Views app on 1920x1080 screen - counter is centered, readable
2. **Mobile User**: Views app on iPhone (375px width) - buttons are tap-friendly (min 44px)
3. **Visual Feedback**: User hovers over button - button changes appearance

### Implementation Details

#### Files/Components
- [`styles.css`](simple-counter-app/styles.css:1) - All styling rules
- [`index.html`](simple-counter-app/index.html:1) - Add header element

#### CSS Architecture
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

#### Key Styling Decisions
1. **Color Scheme**: Modern blue primary with neutral backgrounds
2. **Typography**: System font stack for performance
3. **Counter Size**: `clamp()` for fluid responsive sizing
4. **Button Size**: Min 44x44px for touch targets (WCAG guideline)
5. **Flexbox**: For centering and layout

#### Dependencies
- None (vanilla CSS)

#### Azure Resources
- None needed for this phase

#### Technical Notes
- Use CSS custom properties (variables) for easy theme changes
- Mobile-first approach with `min-width` media queries
- Consider prefers-color-scheme for dark mode (optional enhancement)
- Use `clamp()` for fluid typography

### Testing Strategy
- **Visual Testing**:
  1. Open in Chrome DevTools responsive mode
  2. Test at 320px (small mobile)
  3. Test at 768px (tablet)
  4. Test at 1920px (desktop)
  5. Verify counter is readable at all sizes

- **Interaction Testing**:
  1. Hover over buttons - verify visual feedback
  2. Click buttons - verify active state
  3. Tap on mobile simulator - verify buttons are easy to tap

- **Cross-Browser**:
  - Test in Chrome, Firefox, Safari (if available)

### Deployment Notes
- Still local development only
- App is now demo-ready with professional appearance

### Unanswered Questions
- [ ] Dark mode support? (Can be added as future enhancement)
- [ ] Animation on counter change? (Can be added as future enhancement)

---

## Phase 3: Persistence

### Background
This phase adds **localStorage integration** so the counter value persists across page refreshes and browser sessions. This completes the core functional requirements (FR5, FR6) and delivers the "remember my count" user value.

### User Story
As a **user**, I want **the counter to remember my value when I close the browser** so that **I don't lose my count**.

### Acceptance Criteria
- [ ] AC1: Counter value is saved to localStorage on every change
- [ ] AC2: Counter value is loaded from localStorage on page load
- [ ] AC3: If no saved value exists, counter starts at 0
- [ ] AC4: Refreshing the page retains the counter value
- [ ] AC5: Opening a new tab shows the same persisted value
- [ ] AC6: Clearing browser data resets counter to 0 (expected behavior)

### Use Cases
1. **Page Refresh (UC4)**: User has count of 42, refreshes page → still shows 42
2. **New Tab**: User opens app in new tab → shows persisted value
3. **First Visit**: New user visits app → counter starts at 0
4. **Browser Restart**: User closes browser, reopens → counter shows last value

### Implementation Details

#### Files/Components
- [`app.js`](simple-counter-app/app.js:1) - Add localStorage functions

#### JavaScript Changes
```javascript
const STORAGE_KEY = 'simple-counter-value';

// Load saved value on startup
function loadCount() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved !== null ? parseInt(saved, 10) : 0;
}

// Save value to localStorage
function saveCount() {
  localStorage.setItem(STORAGE_KEY, count.toString());
}

// Modified update function
function updateDisplay() {
  display.textContent = count;
  saveCount(); // Persist on every change
}

// Initialize on page load
let count = loadCount();
updateDisplay();
```

#### Storage Format
- Key: `simple-counter-value`
- Value: String representation of integer (e.g., "42", "-5")

#### Dependencies
- Browser localStorage API (standard, no polyfill needed)

#### Azure Resources
- None needed for this phase

#### Technical Notes
- localStorage is synchronous - fine for this use case
- Always parse as integer when loading (stored as string)
- Handle `null` case for first-time visitors
- Consider wrapping in try-catch for private browsing mode (optional)

### Testing Strategy
- **Persistence Testing**:
  1. Set counter to 42
  2. Refresh page → verify shows 42
  3. Open new tab with same URL → verify shows 42
  4. Close browser, reopen → verify shows 42

- **Edge Cases**:
  1. Clear localStorage in DevTools → refresh → verify shows 0
  2. Manually set invalid value in localStorage → verify graceful handling

- **DevTools Verification**:
  1. Open Application tab in DevTools
  2. Navigate to Local Storage
  3. Verify `simple-counter-value` key updates on each click

### Deployment Notes
- Still local development only
- App is now feature-complete and ready for deployment

### Unanswered Questions
- [ ] Should there be a "clear saved data" button? (Not in requirements)

---

## Phase 4: Azure Deployment

### Background
This final phase deploys the completed app to **Azure Static Web Apps**. It establishes the CI/CD pipeline via GitHub integration, making the app publicly accessible. This completes NFR6 and AC7.

### User Story
As a **developer**, I want **my counter app deployed to Azure** so that **I can access it from anywhere and share it with others**.

### Acceptance Criteria
- [ ] AC1: Code is pushed to a GitHub repository
- [ ] AC2: Azure Static Web App resource is created (Free tier)
- [ ] AC3: GitHub repository is connected to Azure SWA
- [ ] AC4: App automatically deploys on push to main branch
- [ ] AC5: App is accessible via `*.azurestaticapps.net` URL
- [ ] AC6: App loads within 2 seconds (NFR3)
- [ ] AC7: All counter functionality works on deployed version
- [ ] AC8: HTTPS is enabled (automatic with SWA)

### Use Cases
1. **Initial Deployment**: Developer pushes code → app appears on Azure URL
2. **Continuous Deployment**: Developer pushes update → app automatically updates
3. **Public Access**: User accesses app via Azure URL from any device
4. **Share Link**: Developer shares URL with friends/colleagues

### Implementation Details

#### Files/Components
- [`staticwebapp.config.json`](simple-counter-app/staticwebapp.config.json) - SWA configuration (optional)
- `.github/workflows/azure-static-web-apps-*.yml` - Auto-generated by Azure

#### SWA Configuration (Optional)
```json
{
  "navigationFallback": {
    "rewrite": "/index.html"
  }
}
```

#### Deployment Steps
1. **Create GitHub Repository**
   ```bash
   gh repo create simple-counter-app --public --source=. --push
   ```

2. **Create Azure Static Web App** (via Azure Portal or CLI)
   ```bash
   az staticwebapp create \
     --name simple-counter-app \
     --resource-group learn-rg \
     --source https://github.com/[username]/simple-counter-app \
     --location "eastus2" \
     --branch main \
     --app-location "/" \
     --output-location "/" \
     --login-with-github
   ```

3. **Verify Deployment**
   - Check GitHub Actions for successful workflow
   - Access the generated Azure URL

#### Dependencies
- GitHub account
- Azure subscription with $150 credit
- Azure CLI (optional, can use Portal)
- GitHub CLI (optional, can use web interface)

#### Azure Resources
| Resource | SKU | Estimated Cost |
|----------|-----|----------------|
| Azure Static Web Apps | Free | $0/month |

#### Technical Notes
- No build step needed (vanilla HTML/CSS/JS)
- App location: `/` (root of repo)
- Output location: `/` (no build output folder)
- Free tier includes SSL and global CDN

### Testing Strategy
- **Deployment Verification**:
  1. Push code to GitHub
  2. Check GitHub Actions workflow status
  3. Wait for deployment to complete (~2 minutes)
  4. Access Azure URL

- **Functional Testing on Production**:
  1. Verify counter increments/decrements
  2. Verify reset works
  3. Refresh page - verify persistence
  4. Test on mobile device

- **Performance Testing**:
  1. Open DevTools → Network tab
  2. Hard refresh (Ctrl+Shift+R)
  3. Verify total load time < 2 seconds

### Deployment Notes
- GitHub Actions workflow is auto-generated by Azure
- Deployments trigger on push to `main` branch
- Preview environments created for pull requests (Free tier feature)

### Unanswered Questions
- [ ] Custom domain setup? (Not required, can be added later)
- [ ] Which Azure region? (Recommend closest to user, e.g., East US 2)

---

## Technical Architecture

```mermaid
graph TB
    subgraph "Client Browser"
        HTML[index.html]
        CSS[styles.css]
        JS[app.js]
        LS[(localStorage)]
    end
    
    subgraph "Azure Static Web Apps"
        CDN[Global CDN]
        SSL[Free SSL]
    end
    
    subgraph "GitHub"
        REPO[Repository]
        GHA[GitHub Actions]
    end
    
    USER[User] --> CDN
    CDN --> HTML
    HTML --> CSS
    HTML --> JS
    JS <--> LS
    
    DEV[Developer] --> REPO
    REPO --> GHA
    GHA --> CDN
```

## Risk Assessment

| Risk | Impact | Likelihood | Mitigation |
|------|--------|------------|------------|
| localStorage not available (private browsing) | Low | Low | App works, just doesn't persist. Could add try-catch. |
| Azure Free tier limits exceeded | Low | Very Low | 100GB/month bandwidth - impossible to exceed for personal use |
| Browser compatibility issues | Low | Low | Using standard APIs, modern browsers all supported |
| GitHub Actions deployment failure | Medium | Low | Retry deployment, check logs for errors |

## Success Metrics

After all phases are complete, verify:
- [ ] All 8 Acceptance Criteria from requirements.md pass
- [ ] All 7 Functional Requirements implemented
- [ ] All 6 Non-Functional Requirements met
- [ ] App is publicly accessible on Azure
- [ ] CI/CD pipeline working (push to deploy)

---

## Next Steps

After this plan is approved:
1. Use `issue-creator` mode to create GitHub issues for each phase
2. Use `code` mode to implement each phase sequentially
3. Use `swa-deploy` mode for Phase 4 Azure deployment

---

*Document created: 2026-01-10*
*Mode: Phase Planner*
*Status: Ready for Implementation*
