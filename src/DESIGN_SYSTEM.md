# Lingua Design System

The Lingua app uses a comprehensive design system built with NativeWind and Tailwind CSS. This guide explains how to use the design system in your components.

## Brand Identity

**App Name:** Lingua  
**Mascot:** Fox character  
**Primary Font:** Poppins

## Color System

### Primary Colors

- **Lingua Purple**: `#6C4EF5` - Main brand color
- **Lingua Deep Purple**: `#5B3BF6` - Darker variant
- **Lingua Blue**: `#4D8BFF` - Secondary brand color
- **Lingua Green**: `#21C168` - Accent color

### Semantic Colors

- **Success**: `#21C168` - For positive actions/states
- **Warning**: `#FFC800` - For warnings and cautions
- **Streak**: `#FF8400` - For streak/achievement indicators
- **Error**: `#FF4D4F` - For errors and destructive actions
- **Info**: `#4D8BFF` - For informational messages

### Neutral Colors

- **Text Primary**: `#0D1328` - Main text color
- **Text Secondary**: `#6B7280` - Secondary text color
- **Border**: `#E5E7EB` - Border color
- **Surface**: `#F6F7FB` - Surface/card background
- **Background**: `#FFFFFF` - App background

## Typography

The app uses Poppins font with the following scale:

| Level       | Size | Weight         | Line Height | Usage              |
| ----------- | ---- | -------------- | ----------- | ------------------ |
| H1          | 32px | Bold (700)     | 1.2         | Page/Screen titles |
| H2          | 24px | SemiBold (600) | 1.3         | Section titles     |
| H3          | 20px | SemiBold (600) | 1.3         | Card/Module titles |
| H4          | 16px | Medium (500)   | 1.4         | Subheadings        |
| Body Large  | 16px | Regular (400)  | 1.6         | Important content  |
| Body Medium | 14px | Regular (400)  | 1.6         | Standard text      |
| Body Small  | 13px | Regular (400)  | 1.6         | Supplementary text |
| Caption     | 11px | Regular (400)  | 1.4         | Labels & meta text |

## Using the Design System

### 1. Typography Components

Import and use pre-built typography components:

```tsx
import { H1, H2, BodyMedium, Caption } from "@/components";

export function MyComponent() {
  return (
    <>
      <H1>Page Title</H1>
      <H2>Section Title</H2>
      <BodyMedium>Body text content</BodyMedium>
      <Caption>Small label text</Caption>
    </>
  );
}
```

### 2. Design Tokens

Access colors and typography values directly:

```tsx
import { colors, typography, spacing } from "@/constants/tokens";

export function MyComponent() {
  return (
    <View style={{ backgroundColor: colors.primary.lingua }}>
      <Text style={{ color: colors.neutral.textPrimary }}>Content</Text>
    </View>
  );
}
```

### 3. Tailwind Classes

Use Tailwind CSS classes for styling:

```tsx
<View className="bg-lingua-purple rounded-lg p-4">
  <Text className="text-h1 text-white">Title</Text>
  <Text className="text-body-md text-text-secondary">Description</Text>
</View>
```

### 4. Themed Components

Use the themed components for consistent styling:

```tsx
import { ThemedView, ThemedText } from "@/components";

export function MyComponent() {
  return (
    <ThemedView variant="surface" className="rounded-lg p-4">
      <ThemedText type="title">Title</ThemedText>
      <ThemedText type="default">Body text</ThemedText>
    </ThemedView>
  );
}
```

## Common Patterns

### Buttons

Use the button utilities for consistent button styling:

```tsx
<View className="btn-primary">
  <Text className="btn-primary-text">Click me</Text>
</View>

<View className="btn-secondary">
  <Text className="btn-secondary-text">Click me</Text>
</View>
```

### Cards

Create cards with the card utility:

```tsx
<View className="card p-4 mb-4">
  <H3>Card Title</H3>
  <BodyMedium>Card content goes here</BodyMedium>
</View>
```

### Spacing

Use consistent spacing values:

```tsx
import { spacing } from "@/constants/tokens";

<View style={{ padding: spacing.md, marginTop: spacing.lg }}>
  {/* Content */}
</View>;
```

## Extending the Design System

To add new colors or typography styles:

1. **Update `tailwind.config.js`** - Add new colors to the `theme.extend.colors` section
2. **Update `src/constants/tokens.ts`** - Add new tokens to the TypeScript exports
3. **Create components** - Build new component types as needed
4. **Update `global.css`** - Add new utility classes if needed

## Best Practices

1. **Use Design Tokens** - Always use the design tokens instead of hardcoding colors
2. **Semantic Colors** - Use semantic colors (success, error, warning) for their intended purpose
3. **Typography Components** - Prefer the typography components for consistent text styling
4. **Responsive Design** - Use Tailwind's responsive utilities for adaptive layouts
5. **Accessibility** - Ensure sufficient color contrast and readable text sizes
6. **Consistency** - Keep components and styling consistent across the app

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com)
- [NativeWind Documentation](https://www.nativewind.dev)
- [React Native Typography Best Practices](https://reactnative.dev/docs/text)
