/**
 * Simple Counter App
 * A vanilla JavaScript counter with localStorage persistence
 */

(function() {
    'use strict';

    // Constants
    const STORAGE_KEY = 'simple-counter-value';

    // State
    let count = 0;

    // DOM Elements
    const display = document.getElementById('counter-display');
    const incrementBtn = document.getElementById('increment-btn');
    const decrementBtn = document.getElementById('decrement-btn');
    const resetBtn = document.getElementById('reset-btn');

    /**
     * Load counter value from localStorage
     * @returns {number} The saved counter value, or 0 if none exists
     */
    function loadCount() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved !== null) {
                const parsed = parseInt(saved, 10);
                return isNaN(parsed) ? 0 : parsed;
            }
        } catch (e) {
            // localStorage may not be available (private browsing)
            console.warn('localStorage not available:', e.message);
        }
        return 0;
    }

    /**
     * Save counter value to localStorage
     */
    function saveCount() {
        try {
            localStorage.setItem(STORAGE_KEY, count.toString());
        } catch (e) {
            // localStorage may not be available (private browsing)
            console.warn('Could not save to localStorage:', e.message);
        }
    }

    /**
     * Update the display and persist the value
     */
    function updateDisplay() {
        display.textContent = count;
        display.classList.remove('animate');
        // Trigger reflow to restart animation
        void display.offsetWidth;
        display.classList.add('animate');
        saveCount();
    }

    /**
     * Increment the counter by 1
     */
    function increment() {
        count++;
        updateDisplay();
    }

    /**
     * Decrement the counter by 1
     */
    function decrement() {
        count--;
        updateDisplay();
    }

    /**
     * Reset the counter to 0
     */
    function reset() {
        count = 0;
        updateDisplay();
    }

    /**
     * Handle keyboard shortcuts
     * @param {KeyboardEvent} e 
     */
    function handleKeyboard(e) {
        switch (e.key) {
            case 'ArrowUp':
            case '+':
            case '=':
                increment();
                e.preventDefault();
                break;
            case 'ArrowDown':
            case '-':
            case '_':
                decrement();
                e.preventDefault();
                break;
            case 'r':
            case 'R':
            case '0':
                reset();
                e.preventDefault();
                break;
        }
    }

    /**
     * Initialize the app
     */
    function init() {
        // Load persisted value
        count = loadCount();
        display.textContent = count;

        // Add event listeners for buttons
        incrementBtn.addEventListener('click', increment);
        decrementBtn.addEventListener('click', decrement);
        resetBtn.addEventListener('click', reset);

        // Add keyboard shortcuts
        document.addEventListener('keydown', handleKeyboard);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
