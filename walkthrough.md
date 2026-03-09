# Walkthrough - Adjusting OEM Image Layout for Mobile

I have updated the layout of the OEM images to ensure they display as a pair (side-by-side) even on small screens, instead of stacking vertically.

## Changes

### Home.css

Modified `.oem-page-container` and `.oem-full-image` to prevent wrapping and allow images to shrink.

```css
.oem-page-container {
    /* ... */
    flex-wrap: nowrap; /* Force single row */
}

.oem-full-image {
    /* ... */
    min-width: 0; /* Allow shrinking below content size */
}
```

## Verification Results

### Visual Verification
- On small screens (mobile), the two OEM images now stay side-by-side.
- They resize proportionally to fit the screen width.
