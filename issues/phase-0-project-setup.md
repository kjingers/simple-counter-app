# Phase 0: Project Setup

**Labels**: `phase:0`, `type:infrastructure`, `priority:high`, `status:ready`

**Depends On**: None

## Background

This foundational phase creates the repository structure and basic HTML skeleton. It establishes the project foundation that all subsequent phases build upon. Even at this minimal stage, the page can be opened in a browser to verify the structure works.

## User Story

As a **developer**, I want **a properly structured project with basic HTML** so that **I have a foundation to build the counter functionality**.

## Acceptance Criteria

- [ ] AC1: Project folder contains `index.html`, `styles.css`, and `app.js` files
- [ ] AC2: `index.html` includes proper HTML5 doctype and semantic structure
- [ ] AC3: CSS and JS files are linked in the HTML
- [ ] AC4: Opening `index.html` in a browser shows a blank page with no console errors
- [ ] AC5: Page title is "Simple Counter"

## Use Cases

1. **Developer opens project**
   - Given: The project files exist
   - When: Developer opens `index.html` directly in browser
   - Then: Page loads without errors

2. **Files are linked correctly**
   - Given: HTML file references CSS and JS files
   - When: Browser dev tools are opened
   - Then: CSS and JS files are loaded without 404s

## Implementation Details

- **Files**: 
  - `index.html` - Main HTML page with semantic structure
  - `styles.css` - Empty CSS file (placeholder)
  - `app.js` - Empty JS file (placeholder)

- **File Structure**:
  ```
  simple-counter-app/
  ├── index.html
  ├── styles.css
  ├── app.js
  └── requirements.md (existing)
  ```

- **Dependencies**: None (vanilla HTML/CSS/JS)

- **Azure Resources**: None needed for this phase

## Technical Notes

- Use HTML5 semantic elements (`<main>`, `<section>`)
- Include viewport meta tag for mobile responsiveness
- Add placeholder elements for counter display and buttons

## Testing Strategy

**Manual Verification**: Open `index.html` in browser, check for:
1. No console errors
2. Page title displays correctly
3. Network tab shows CSS/JS files loaded

## Deployment Notes

- Not deployed to Azure yet - local development only
- Can use VS Code Live Server extension for local testing

## Unanswered Questions

- None - this phase is straightforward

## Estimated Effort

30 minutes
