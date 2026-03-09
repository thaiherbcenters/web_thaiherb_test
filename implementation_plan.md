# Update Best Seller Grid Content

The user wants to remove the price from the best seller grid items and instead display the Product Name, Category, and Description.

## User Review Required

> [!NOTE]
> I will replace the Price display with Category and Description.
> The layout will be adjusted to accommodate the additional text.

## Proposed Changes

### Frontend

#### [MODIFY] [Home.jsx](file:///c:/test_ai/thaiherb1/src/pages/Home.jsx)
- In `best-seller-grid-small` loop:
    - Keep `product.name`.
    - Remove `product.price`.
    - Add `product.category` (e.g., as a subtitle or small tag).
    - Add `product.description` (truncated if necessary).

#### [MODIFY] [Home.css](file:///c:/test_ai/thaiherb1/src/pages/Home.css)
- Add or update styles for:
    - `.small-product-category`: Smaller font, maybe gray or designated color.
    - `.small-product-desc`: Font size for details, limit lines to prevent layout breaking (using `line-clamp`).

## Verification Plan

### Manual Verification
1. Open Homepage.
2. Check the 4 items in the Best Seller grid.
3. Verify they show Name, Category, and Description.
4. Verify Price is GONE.
5. Check visual spacing and "Shop" button alignment.
