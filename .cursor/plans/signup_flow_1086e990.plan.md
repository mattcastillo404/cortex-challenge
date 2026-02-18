---
name: Signup Flow
overview: Replace the current placeholder App.tsx with a two-step "Signup to get a quote" form for the fake ACME insurance company, using the existing shadcn/Tailwind/Radix stack.
todos:
  - id: replace-app
    content: "Replace src/App.tsx with the two-step signup form (Step 1: birthdate + ZIP; Step 2: username, password, confirm password, strength meter, social auth buttons, opt-in checkboxes)"
    status: pending
isProject: false
---

# Two-Step Signup Quote Form

## Flow Structure

```mermaid
flowchart LR
  Step1["Step 1\nBirthdate + ZIP"] -->|"Next"| Step2["Step 2\nUsername + Password\n+ Auth buttons\n+ Opt-ins"]
  Step2 -->|"Back"| Step1
  Step2 -->|"Submit"| Done["Quote submitted"]
```



## Files to Change

- `[src/App.tsx](src/App.tsx)` — full replacement with the two-step form component

## What will be built (all in one file)

**Step 1 — Basic Info**

- Birthdate input (`<input type="date">`)
- ZIP code input (`<input type="text" maxLength={5}>`)
- "Next" button → advances to step 2

**Step 2 — Account Setup**

- Email input (replaces generic username — validated as a proper email format)
- Password input (with show/hide toggle via lucide-react `Eye`/`EyeOff` icon)
- Confirm password input (same toggle)
- Password strength meter: computed from password value, displayed as a segmented bar (Weak / Fair / Strong / Very Strong) with color feedback; minimum 8 characters required
- Social auth buttons (branded, outline style) for Google, GitHub, Facebook, Twitter — using SVG icons inline (no extra package needed)
- Checkbox: "Opt in to marketing communications" (optional)
- Checkbox: "I agree to the privacy policy" (required — must be checked to submit)
- "Back" button + "Get My Quote" submit button

**Shared**

- Step indicator (e.g. "Step 1 of 2") at the top
- All fields are required (birthdate, ZIP, email, password, confirm password)
- Form state managed with `useState` in `App.tsx`
- Validation rules:
  - Birthdate: required
  - ZIP: required, exactly 5 digits
  - Email: required, valid email format
  - Password: required, minimum 8 characters
  - Confirm password: required, must match password exactly
  - Privacy policy checkbox: required (must be checked)
- Inline error messages per field, shown on blur or submit attempt
- Uses existing `Button` component from `src/components/ui/button.tsx`
- Clean centered card layout matching the ACME brand (white card, blue/orange accents from the existing design language)

## No new dependencies needed

All icons come from the already-installed `lucide-react`. No additional packages required.