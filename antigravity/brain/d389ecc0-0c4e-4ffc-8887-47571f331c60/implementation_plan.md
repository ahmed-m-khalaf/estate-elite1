# UI and Theme Enhancements

The project is missing Tailwind CSS, which causes responsiveness and styling issues. The user also requested a blue color scheme and a fix for dark/light mode.

## Proposed Changes

### Dependencies
- Install `tailwindcss`, `postcss`, `autoprefixer`.

### Configuration

#### [NEW] [tailwind.config.js](file:///c:/Users/CS/.gemini/antigravity/scratch/real-estate-app/tailwind.config.js)
- Configure content paths.
- Set `darkMode` to `'class'`.
- Extend theme with a new `primary` blue color.

#### [NEW] [postcss.config.js](file:///c:/Users/CS/.gemini/antigravity/scratch/real-estate-app/postcss.config.js)
- Standard PostCSS config.

### Source Files

#### [MODIFY] [src/index.css](file:///c:/Users/CS/.gemini/antigravity/scratch/real-estate-app/src/index.css)
- Replace custom CSS with Tailwind directives.

#### [MODIFY] [src/context/ThemeContext.jsx](file:///c:/Users/CS/.gemini/antigravity/scratch/real-estate-app/src/context/ThemeContext.jsx)
- Update to toggle `class="dark"` on `document.documentElement` instead of `data-theme`.

#### [MODIFY] [src/pages/Home.jsx](file:///c:/Users/CS/.gemini/antigravity/scratch/real-estate-app/src/pages/Home.jsx)
- Update gradient colors from purple to blue.
- Ensure responsive classes are working (they should work automatically once Tailwind is installed).

#### [MODIFY] [src/components/Navbar.jsx](file:///c:/Users/CS/.gemini/antigravity/scratch/real-estate-app/src/components/Navbar.jsx)
- Update any hardcoded colors to match the new blue theme.

## Verification Plan

### Automated Tests
- Run `npm run build` to ensure Tailwind builds correctly.

### Manual Verification
- Start dev server.
- Check responsiveness (resize window).
- Toggle dark/light mode and verify colors change.
- Verify the main color is now a blue gradient.
