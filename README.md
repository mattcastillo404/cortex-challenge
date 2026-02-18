# Cortex Challenge — Insurance Signup Flow

A two-step signup/quote flow for a fictional insurance company (ACME Insurance), built as a frontend coding challenge.

## Tech Stack

| Category | Technology |
|---|---|
| Framework | React 19 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui (Radix UI primitives) |
| Animation | Motion (motion/react) |
| Date Picker | react-day-picker + date-fns |
| Icons | Lucide React |
| Theming | next-themes |

## Flow Overview

The app is a two-step multi-page-style form rendered in a split-screen layout (form on the left, hero image on the right).

### Step 1 — Eligibility Check
Collects the user's **date of birth** and **ZIP code**.

- Birthdate can be entered via a masked text input (auto-formats to `MM/DD/YYYY`) or a calendar picker popover.
- Validates that the user is **18 or older** and that the ZIP is exactly 5 digits.
- Inline, on-blur validation with error messages.

### Step 2 — Account Creation
Collects **email**, **password**, and **consent checkboxes**.

- Social auth buttons (Google, GitHub, Facebook, Twitter) — UI only.
- Password visibility toggle.
- Real-time **password strength meter** (Weak / Fair / Strong / Very Strong) based on length, character variety, and symbols.
- Requires agreement to the Privacy Policy before submitting.
- Animated entry transition via Motion.

### Success State
After a valid Step 2 submission, a **success card** is shown confirming the quote request.

## Project Structure

```
src/
├── assets/          # Images and SVGs
├── components/
│   ├── ui/          # shadcn/ui primitives (Button, Input, etc.)
│   ├── Step1Form.tsx
│   ├── Step2Form.tsx
│   ├── SuccessCard.tsx
│   ├── PasswordInput.tsx
│   ├── PasswordStrengthMeter.tsx
│   └── icons/
├── hooks/
│   ├── useStep1Form.ts
│   └── useStep2Form.ts
├── types/
│   └── registration.ts
├── utils/
│   └── validation.ts
└── App.tsx
```

## Getting Started

```bash
npm install
npm run dev
```
