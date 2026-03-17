# Copilot Instructions

## Project
React Native + Expo + TypeScript **Bond Yield Calculator** app.

---

## Code Style
- Always use **TypeScript**. No `any` types ever.  
- Adhere to SOLID principles as much as possible
- Functional components only. No class components.  
- Always destructure props.  
- Use `const` arrow functions, not `function` declarations.  
- Component names: **PascalCase** (e.g., `CalculatorScreen`, `CashFlowTable`).  
- Utility functions and variables: **camelCase** (e.g., `calculateYTM`, `currentYield`).  
- Boolean functions or variables should always start with **is** prefix (e.g., `isSuccess`)
- React hooks should always start with **use** prefix (e.g., `useBondCalculator`)

---

## Structure & File Conventions
- **Business logic:** `src/utils/` — never inside components  
  - Each file should export a single function
  - Reusable utility functions should be in separate files and should be used by other utility functions or components.
  - File names: **camelCase**  e.g., `bondCalculations.ts`  
- **TypeScript interfaces:** `types/bond.ts`  
- **Screens:** `src/screens/`  
  - File names: PascalCase matching component name, e.g., `CalculatorScreen.tsx`  
- **Reusable UI components:** `src/components/`  
  - File names: PascalCase, e.g., `ResultCard.tsx`, `InputField.tsx`  
- **Folders:** always include `index.ts` to export files  

---

## Logic Rules
- All calculation functions in `utils/` must be **pure functions**  
- **YTM calculation:** use **Newton-Raphson iteration**  
- Validate coupon frequency: annual / semi-annual  
- Always calculate `premium/discount` correctly  

---

## Naming Conventions
- **Screens:** PascalCase, `Screen` suffix (`CalculatorScreen.tsx`)  
- **Components:** PascalCase (`ResultCard.tsx`)  
- **Utils / Logic Functions:** camelCase (`calculateYTM`) 

---

## Styling
- Use **NativeWind (Tailwind for React Native)**  
- No inline styles  
- No hardcoded colors — use **theme variables**  
- Class names must be descriptive  
  - Example: `bg-primary`, `text-secondary`, `p-4`, `rounded-lg`  

---

## General
- Never leave TODO comments in code  
- Always handle **loading and error states**  
- Keep components **small and single-responsibility**  
- Write **self-documenting code**; comments only for complex formulas or business logic  
- Use **clear and consistent naming** for variables and functions  

---

## Copilot-Specific Instructions
- Always follow this document when generating code  
- Generate **one module/function at a time**, not the whole app at once  
- If you need multiple files, **generate them in order** (utils → helpers → components → screens)  
- Validate calculations after generation before moving to the next module  
- If a suggestion violates these rules (TS types, pure functions, structure), **refine the prompt** before accepting  