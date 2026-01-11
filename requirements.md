# Simple Counter App - Requirements Document

## Background

This is a **learning project** aimed at building a simple web application to gain hands-on experience with Azure hosting. The user has a $150/month Azure credit and wants to create something practical while learning to deploy to Azure Static Web Apps.

The app concept is straightforward: a counter with increment, decrement, and reset functionality. While simple in scope, it provides a solid foundation for learning web development fundamentals and Azure deployment workflows.

## Target Users

| User Type | Description | Context |
|-----------|-------------|---------|
| **Primary** | The developer (you) | Personal learning and portfolio project |
| **Secondary** | Friends/colleagues | Demonstrating what you've built, sharing for fun |

**User Characteristics:**
- Tech-savvy individuals who understand what a counter does
- No special accessibility requirements identified (yet)
- Single concurrent user expected (personal use)

## Use Cases

### UC1: Increment Counter
**As a** user viewing the counter page  
**I want** to click a "+" button  
**So that** the counter value increases by 1

**Flow:**
1. User sees the current counter value displayed prominently
2. User clicks the "+" (increment) button
3. Counter value increases by 1
4. Updated value is displayed immediately
5. Value is persisted to local storage

### UC2: Decrement Counter
**As a** user viewing the counter page  
**I want** to click a "-" button  
**So that** the counter value decreases by 1

**Flow:**
1. User sees the current counter value displayed prominently
2. User clicks the "-" (decrement) button
3. Counter value decreases by 1
4. Updated value is displayed immediately
5. Value is persisted to local storage

### UC3: Reset Counter
**As a** user viewing the counter page  
**I want** to click a "Reset" button  
**So that** the counter returns to zero

**Flow:**
1. User clicks the "Reset" button
2. Counter value is set to 0
3. Display updates to show 0
4. Value (0) is persisted to local storage

### UC4: Persistent State
**As a** user returning to the page  
**I want** the counter to remember my last value  
**So that** I don't lose my count when I close the browser

**Flow:**
1. User closes or refreshes the browser
2. User returns to the counter page
3. Counter loads the previously saved value from local storage
4. User continues from where they left off

## Requirements

### Functional Requirements

- [ ] **FR1**: Display a counter value as a large, readable number
- [ ] **FR2**: Provide an increment button ("+") that adds 1 to the counter
- [ ] **FR3**: Provide a decrement button ("-") that subtracts 1 from the counter
- [ ] **FR4**: Provide a reset button that sets the counter to 0
- [ ] **FR5**: Persist counter value to browser local storage
- [ ] **FR6**: Load persisted value on page load (default to 0 if none exists)
- [ ] **FR7**: Allow counter to go negative (no floor constraint specified)

### Non-Functional Requirements

- [ ] **NFR1**: Modern, visually appealing design with nice colors
- [ ] **NFR2**: Counter number should be large and easy to read
- [ ] **NFR3**: Page should load quickly (< 2 seconds on typical connection)
- [ ] **NFR4**: Responsive design that works on both desktop and mobile
- [ ] **NFR5**: No backend/server required - fully client-side
- [ ] **NFR6**: Must work on Azure Static Web Apps Free tier

## Acceptance Criteria

- [ ] **AC1**: Clicking "+" button increases the displayed number by 1
- [ ] **AC2**: Clicking "-" button decreases the displayed number by 1
- [ ] **AC3**: Clicking "Reset" button sets the displayed number to 0
- [ ] **AC4**: Refreshing the page retains the counter value
- [ ] **AC5**: Opening in a new tab/window shows the persisted value
- [ ] **AC6**: Counter displays correctly on mobile screen sizes
- [ ] **AC7**: App is accessible via Azure Static Web Apps URL
- [ ] **AC8**: App loads and is interactive within 2 seconds

## Technical Considerations

### Recommended Azure Services

| Service | Purpose | Estimated Cost |
|---------|---------|----------------|
| **Azure Static Web Apps (Free tier)** | Web hosting | $0/month |
| **GitHub** | Source control & CI/CD trigger | Free |

**Why Azure Static Web Apps?**
- ✅ Free tier includes web hosting for static content (HTML, CSS, JS)
- ✅ Free SSL certificates (auto-renewed)
- ✅ Global CDN distribution
- ✅ GitHub integration for automatic deployments
- ✅ Custom domains (2 per app on free tier)
- ✅ 250 MB app size limit (more than enough for this app)
- ✅ No server-side code needed

### Tech Stack Decision: React vs Vanilla JS

| Option | Pros | Cons |
|--------|------|------|
| **Vanilla HTML/CSS/JS** | Simpler, no build step, faster to deploy, smaller bundle | Less scalable if app grows |
| **React** | Familiar if you know it, component-based, good for learning React deployment | Overkill for this scope, requires build configuration |

**Recommendation**: **Vanilla HTML/CSS/JS**

Given the simple scope (single page, 3 buttons, local storage), vanilla JavaScript is the pragmatic choice:
- No build tooling required
- Faster deployment setup
- Smaller learning curve for Azure deployment
- Can always migrate to React later if needed

### Architecture Notes

```
simple-counter-app/
├── index.html          # Main HTML page
├── styles.css          # Styling (modern, clean look)
├── app.js              # Counter logic + local storage
└── staticwebapp.config.json  # (optional) SWA routing config
```

**Key Technical Decisions:**
1. **Local Storage API** for persistence - simple, no backend needed
2. **CSS Custom Properties** for easy theming/color changes
3. **Semantic HTML** with accessible button labels
4. **Mobile-first CSS** with responsive design

### Deployment Workflow

1. Push code to GitHub repository
2. Connect GitHub repo to Azure Static Web Apps
3. SWA automatically builds and deploys on push
4. Access app via `*.azurestaticapps.net` URL

## Constraints

- **Budget**: $150/month Azure credit (Free tier will use $0)
- **Complexity**: Keep it simple - this is a learning project
- **Timeline**: Not specified, but implied to be a quick project
- **Skills**: User knows React and presumably HTML/CSS/JS basics

## Unanswered Questions

These don't block implementation but could be refined:

- [ ] **UQ1**: Should the counter have a maximum or minimum value, or allow any integer?
- [ ] **UQ2**: Should negative numbers be displayed differently (e.g., red color)?
- [ ] **UQ3**: Any preference for color scheme? (dark mode, light mode, specific brand colors?)
- [ ] **UQ4**: Should there be any animation/transition effects when the number changes?
- [ ] **UQ5**: Is there a preference for button arrangement (horizontal row vs vertical stack)?
- [ ] **UQ6**: Should the app have a title/header, or just the counter?
- [ ] **UQ7**: Any interest in adding keyboard shortcuts (e.g., arrow keys to increment/decrement)?
- [ ] **UQ8**: Should the reset button require confirmation to prevent accidental clicks?

---

## Clarifying Questions for Further Refinement

If this were a real conversation, I'd ask these follow-up questions:

1. **Design preferences**: "You mentioned 'modern feel with nice colors' - do you have any examples of apps or websites whose style you like? Or any color preferences like dark mode vs light?"

2. **Counter behavior**: "Should the counter be able to go negative? Like if you hit minus when it's at zero, does it go to -1 or stay at 0?"

3. **Scope creep check**: "Any thoughts on future features? Like would you ever want to track multiple counters, or is this truly just a single counter forever? Just want to make sure the architecture makes sense."

4. **Learning goals**: "Since this is a learning project, is there anything specific you want to learn beyond just hosting on Azure? Like GitHub Actions, or maybe adding some tests?"

---

*Document created: 2026-01-10*  
*Mode: Idea Workshop*  
*Status: Ready for Phase Planning*
