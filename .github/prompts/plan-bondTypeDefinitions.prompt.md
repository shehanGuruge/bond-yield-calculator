## Plan: Create Bond Type Definitions

Create TypeScript interfaces for bond data structures in `types/bond.ts` to support the bond yield calculator app, including input parameters and calculation results.

**Steps**
1. Create the `types/` directory if it doesn't exist.
2. Create `src/types/bond.ts` with Bond interface for input data and BondCalculationResult interface for outputs.
3. Define types for bond properties: face value, coupon rate, frequency, maturity years, current price.
4. Define result types: YTM, current yield, premium/discount indicators.
5. Ensure types are pure TypeScript with no any types, following naming conventions.

**Relevant files**
- `src/types/bond.ts` — New file to contain all bond-related TypeScript interfaces.

**Verification**
1. Check that `src/types/bond.ts` compiles without errors using TypeScript.
2. Verify the interfaces match the calculation logic requirements (YTM via Newton-Raphson, coupon frequency validation).

**Decisions**
- Bond inputs: faceValue (number), couponRate (number, annual), couponFrequency ('annual' | 'semi-annual'), maturityYears (number), currentPrice (number).
- Results: ytm (number), currentYield (number), total interest earned over a life of bond(number), isPremium (boolean), isDiscount (boolean).
- No additional types needed at this stage; can expand later for advanced features.

**Further Considerations**
1. Confirm if maturity should be in years or as a Date object for more precision.
