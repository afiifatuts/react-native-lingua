# Design System Quick Reference

## Setup Complete ✓

The Lingua design system is fully configured and ready to use.

### Configuration Files

- ✓ `tailwind.config.js` - Tailwind configuration with Lingua colors and typography
- ✓ `postcss.config.mjs` - PostCSS configuration
- ✓ `global.css` - Global styles with custom utilities
- ✓ `metro.config.js` - Metro bundler with NativeWind
- ✓ `nativewind.d.ts` - TypeScript definitions

### Design Tokens & Components

- ✓ `src/constants/tokens.ts` - All design tokens (colors, typography, spacing, radius)
- ✓ `src/components/typography.tsx` - Pre-built typography components (H1-H4, Body, Caption)
- ✓ `src/components/themed-text.tsx` - Themed text component with variants
- ✓ `src/components/themed-view.tsx` - Themed view component with variants
- ✓ `src/hooks/use-colors.ts` - Hook to access color tokens
- ✓ `src/hooks/use-fonts.ts` - Font loading setup

### Color Palette

```
Primary:      Purple (#6C4EF5), Deep Purple (#5B3BF6), Blue (#4D8BFF), Green (#21C168)
Semantic:     Success (#21C168), Warning (#FFC800), Streak (#FF8400), Error (#FF4D4F), Info (#4D8BFF)
Neutral:      Text Primary (#0D1328), Text Secondary (#6B7280), Border (#E5E7EB), Surface (#F6F7FB)
```

### Typography Scale

```
H1:        32px | Bold   | Line height 1.2
H2:        24px | 600    | Line height 1.3
H3:        20px | 600    | Line height 1.3
H4:        16px | 500    | Line height 1.4
Body Lg:   16px | Regular| Line height 1.6
Body Md:   14px | Regular| Line height 1.6
Body Sm:   13px | Regular| Line height 1.6
Caption:   11px | Regular| Line height 1.4
```

## Quick Start

### Import design tokens:

```tsx
import { colors, spacing } from "@/constants/tokens";
```

### Use typography components:

```tsx
import { H1, BodyMedium } from "@/components";

<H1>Title</H1>
<BodyMedium>Body text</BodyMedium>
```

### Use Tailwind classes:

```tsx
<View className="bg-lingua-purple rounded-lg p-4">
  <Text className="text-h1 text-white">Content</Text>
</View>
```

## Documentation

See `src/DESIGN_SYSTEM.md` for complete documentation and usage examples.
