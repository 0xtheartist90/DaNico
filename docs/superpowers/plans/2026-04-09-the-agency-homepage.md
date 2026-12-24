# The Agency Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the starter homepage with a premium, Dash-inspired landing page for The Agency.

**Architecture:** Keep the app-router structure intact and implement one polished homepage composed from local content data and a single page component. Use a small helper module for reusable page content and display formatting, then layer the visual treatment with Tailwind classes and a few global utility styles.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS v4, local fonts

---

### Task 1: Add Homepage Content Helpers

**Files:**
- Create: `src/app/(delete-this-and-modify-page.tsx)/agency-content.ts`

- [ ] **Step 1: Write the failing test**

Create a tiny Node assertion command that imports the helper module behavior and expects numbered labels like `00-1`.

- [ ] **Step 2: Run test to verify it fails**

Run: `node --input-type=module -e "import('./src/app/(delete-this-and-modify-page.tsx)/agency-content.ts')"`
Expected: FAIL before file exists

- [ ] **Step 3: Write minimal implementation**

Add homepage data arrays and `formatWorkIndex(index)` helper.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --input-type=module -e "import('./src/app/(delete-this-and-modify-page.tsx)/agency-content.ts').then(m => { if (m.formatWorkIndex(0) !== '00-1') throw new Error('bad index') })"`
Expected: PASS

### Task 2: Replace Starter Homepage

**Files:**
- Modify: `src/app/(delete-this-and-modify-page.tsx)/HomePage.tsx`

- [ ] **Step 1: Replace the starter content with premium homepage sections**

- [ ] **Step 2: Wire in the content helpers and numbered work cards**

- [ ] **Step 3: Keep the implementation build-safe with static local content**

### Task 3: Align Shared Shell

**Files:**
- Modify: `src/app/(delete-this-and-modify-page.tsx)/NavigationBar.tsx`
- Modify: `src/app/(delete-this-and-modify-page.tsx)/NavigationLinks.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Update metadata and shared header branding**

- [ ] **Step 2: Add only the minimal global styles needed for the premium look**

### Task 4: Verify

**Files:**
- Verify: `src/app/(delete-this-and-modify-page.tsx)/agency-content.ts`
- Verify: `src/app/(delete-this-and-modify-page.tsx)/HomePage.tsx`
- Verify: `src/app/layout.tsx`
- Verify: `src/app/globals.css`

- [ ] **Step 1: Run `npm run type-check`**
- [ ] **Step 2: Run `npm run build`**
