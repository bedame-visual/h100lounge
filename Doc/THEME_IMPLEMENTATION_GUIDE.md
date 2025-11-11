# Theme Implementation Guide for h100 Restaurant Website

## Overview
This guide explains how to implement and maintain the theme system using Next.js, Tailwind CSS, and next-themes.

## Architecture

### 1. Theme Provider Setup
The theme system uses `next-themes` for state management and persistence:

\`\`\`tsx
// app/layout.tsx
<ThemeProvider 
  attribute="class" 
  defaultTheme="system" 
  enableSystem 
  disableTransitionOnChange={false}
  storageKey="h100-theme"
>

### 2. Tailwind Configuration
The `tailwind.config.js` extends the default shadcn/ui configuration with restaurant-specific colors:

\`\`\`js
// tailwind.config.js
module.exports = {
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        // CSS custom properties for theme switching
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        // Restaurant brand colors
        stone: { /* stone color palette */ },
        amber: { /* amber color palette */ }
      }
    }
  }
}
\`\`\`

### 3. CSS Variables
Theme colors are defined using HSL values in `globals.css`:

\`\`\`css
:root {
  /* Light mode */
  --background: 0 0% 100%;
  --foreground: 20 14.3% 4.1%;
  /* ... other variables */
}

.dark {
  /* Dark mode */
  --background: 20 14.3% 4.1%;
  --foreground: 60 9.1% 97.8%;
  /* ... other variables */
}
\`\`\`

## Component Implementation

### Theme Toggle Component
The `ThemeToggle` component provides a dropdown menu with three options:

\`\`\`tsx
// components/theme-toggle.tsx
export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  
  // Handle hydration mismatch
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  if (!mounted) {
    return <LoadingState />
  }
  
  return (
    <DropdownMenu>
      {/* Dynamic icon based on current theme */}
      <DropdownMenuTrigger>
        {getThemeIcon()}
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {/* Light, Dark, System options */}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
\`\`\`

## Best Practices

### 1. Hydration Handling
Always handle the hydration mismatch between server and client:

\`\`\`tsx
const [mounted, setMounted] = useState(false)

useEffect(() => {
  setMounted(true)
}, [])

if (!mounted) {
  return <LoadingState />
}
\`\`\`

### 2. Theme-Aware Classes
Use semantic Tailwind classes that automatically adapt to theme:

\`\`\`tsx
// ✅ Good - Uses theme variables
<div className="bg-background text-foreground">

// ❌ Avoid - Hard-coded colors
<div className="bg-white text-black dark:bg-black dark:text-white">
\`\`\`

### 3. Restaurant Brand Colors
Use consistent brand colors throughout:

\`\`\`tsx
// Primary brand color (amber)
<span className="text-amber-600 dark:text-amber-400">

// Accent elements
<Button className="bg-amber-600 hover:bg-amber-700 dark:bg-amber-500">
\`\`\`

### 4. Custom Utilities
Use custom utility classes for common patterns:

\`\`\`css
@layer utilities {
  .text-restaurant-primary {
    @apply text-amber-600 dark:text-amber-400;
  }
}
\`\`\`

## Troubleshooting

### Common Issues

1. **Hydration Mismatch**: Ensure proper mounted state handling
2. **Flash of Wrong Theme**: Use `suppressHydrationWarning` on html element
3. **Dropdown Not Working**: Check z-index and portal rendering
4. **Colors Not Switching**: Verify CSS variable definitions

### Debugging Steps

1. Check browser dev tools for CSS variable values
2. Verify `data-theme` attribute on html element
3. Test theme persistence across page reloads
4. Validate Tailwind class compilation

## File Structure

\`\`\`
├── app/
│   ├── globals.css          # Theme CSS variables
│   └── layout.tsx           # ThemeProvider setup
├── components/
│   ├── theme-provider.tsx   # Next-themes provider
│   └── theme-toggle.tsx     # Theme switcher component
└── tailwind.config.js       # Tailwind configuration
\`\`\`

## Dependencies

\`\`\`json
{
  "next-themes": "^0.2.1",
  "tailwindcss": "^3.4.0",
  "tailwindcss-animate": "^1.0.7"
}
\`\`\`

This implementation provides a robust, accessible, and maintainable theme system that enhances the user experience while maintaining the restaurant's brand identity.
