# Phase 1: Core Counter Logic

**Labels**: `phase:1`, `type:feature`, `priority:high`, `status:blocked`

**Depends On**: #0 (Phase 0: Project Setup)

## Background

This phase implements the core JavaScript functionality: displaying a counter value and responding to increment/decrement/reset button clicks. The UI will be minimal (browser default styles) but fully functional. This delivers the first **user-visible value** - a working counter.

## User Story

As a **user**, I want **to click buttons to increment, decrement, and reset a counter** so that **I can count things**.

## Acceptance Criteria

- [ ] AC1: Counter displays initial value of 0
- [ ] AC2: Clicking "+" button increases counter by 1
- [ ] AC3: Clicking "-" button decreases counter by 1
- [ ] AC4: Clicking "Reset" button sets counter to 0
- [ ] AC5: Counter can go negative (e.g., -1, -5)
- [ ] AC6: Counter updates immediately on button click (no page refresh)

## Use Cases

1. **Increment Counter (UC1)**
   - Given: Counter shows 5
   - When: User clicks "+"
   - Then: Counter shows 6

2. **Decrement Counter (UC2)**
   - Given: Counter shows 5
   - When: User clicks "-"
   - Then: Counter shows 4

3. **Reset Counter (UC3)**
   - Given: Counter shows 42
   - When: User clicks "Reset"
   - Then: Counter shows 0

4. **Negative Numbers**
   - Given: Counter shows 0
   - When: User clicks "-"
   - Then: Counter shows -1

## Implementation Details

- **Files**: 
  - `index.html` - Add counter display and button elements
  - `app.js` - Counter state and event handlers

- **HTML Structure**:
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

- **JavaScript Logic**:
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

- **Dependencies**: None (vanilla JavaScript)

- **Azure Resources**: None needed for this phase

## Technical Notes

- Keep JavaScript modular for easy testing
- Use `const`/`let` (ES6+)
- Consider adding `aria-label` attributes for accessibility

## Testing Strategy

**Manual Testing**:
1. Open `index.html` in browser
2. Verify initial display shows 0
3. Click "+" 5 times → verify shows 5
4. Click "-" 3 times → verify shows 2
5. Click "Reset" → verify shows 0
6. Click "-" 3 times → verify shows -3 (negative works)

**Console Testing**:
```javascript
// In browser console, verify functions are accessible
increment(); // Should update display
console.log(count); // Should show current value
```

## Deployment Notes

- Still local development only
- Functional app can be demonstrated by opening HTML file directly

## Unanswered Questions

- Should button clicks have any feedback (visual/audio)? (Deferred to Phase 2)

## Estimated Effort

1-2 hours
