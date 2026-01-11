# Phase 3: Persistence

**Labels**: `phase:3`, `type:feature`, `priority:medium`, `status:blocked`

**Depends On**: #2 (Phase 2: Styling & UI)

## Background

This phase adds **localStorage integration** so the counter value persists across page refreshes and browser sessions. This completes the core functional requirements (FR5, FR6) and delivers the "remember my count" user value.

## User Story

As a **user**, I want **the counter to remember my value when I close the browser** so that **I don't lose my count**.

## Acceptance Criteria

- [ ] AC1: Counter value is saved to localStorage on every change
- [ ] AC2: Counter value is loaded from localStorage on page load
- [ ] AC3: If no saved value exists, counter starts at 0
- [ ] AC4: Refreshing the page retains the counter value
- [ ] AC5: Opening a new tab shows the same persisted value
- [ ] AC6: Clearing browser data resets counter to 0 (expected behavior)

## Use Cases

1. **Page Refresh (UC4)**
   - Given: Counter shows 42
   - When: User refreshes the page
   - Then: Counter still shows 42

2. **New Tab**
   - Given: Counter shows 42 in current tab
   - When: User opens app in new tab
   - Then: New tab shows persisted value of 42

3. **First Visit**
   - Given: User has never visited the app before
   - When: User visits the app
   - Then: Counter starts at 0

4. **Browser Restart**
   - Given: Counter shows 100
   - When: User closes browser and reopens
   - Then: Counter shows 100

## Implementation Details

- **Files**: 
  - `app.js` - Add localStorage functions

- **JavaScript Changes**:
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

- **Storage Format**:
  - Key: `simple-counter-value`
  - Value: String representation of integer (e.g., "42", "-5")

- **Dependencies**: Browser localStorage API (standard, no polyfill needed)

- **Azure Resources**: None needed for this phase

## Technical Notes

- localStorage is synchronous - fine for this use case
- Always parse as integer when loading (stored as string)
- Handle `null` case for first-time visitors
- Consider wrapping in try-catch for private browsing mode (optional)

## Testing Strategy

**Persistence Testing**:
1. Set counter to 42
2. Refresh page → verify shows 42
3. Open new tab with same URL → verify shows 42
4. Close browser, reopen → verify shows 42

**Edge Cases**:
1. Clear localStorage in DevTools → refresh → verify shows 0
2. Manually set invalid value in localStorage → verify graceful handling

**DevTools Verification**:
1. Open Application tab in DevTools
2. Navigate to Local Storage
3. Verify `simple-counter-value` key updates on each click

## Deployment Notes

- Still local development only
- App is now feature-complete and ready for deployment

## Unanswered Questions

- Should there be a "clear saved data" button? (Not in requirements)

## Estimated Effort

30-45 minutes
