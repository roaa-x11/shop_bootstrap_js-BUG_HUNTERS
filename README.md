# Bug Hunters – TechMart Electronics Store

An interactive Arabic (RTL) electronics store built with HTML, CSS, Bootstrap 5 and JavaScript.
The project was given to me with intentionally planted bugs, and my task was to find the root
cause of each one and fix it without removing any feature.

## Features
- Product search, category filter and price sorting
- Shopping cart with quantity controls and stock limits
- Coupon code support (SAVE10)
- Checkout form with validation
- Cart saved in localStorage
- Responsive, RTL layout with accessibility improvements

## Bugs I Fixed
- **Category filter** showed the opposite categories (`!==` instead of `===`)
- **Price sorting** was reversed (cheapest/most expensive swapped)
- **Empty state** message checked the wrong array
- **Search** was case-sensitive and only ran when the input lost focus
- **Add to cart** increased the quantity by 2 instead of 1
- **Stock limit** was not enforced
- **Removing items** did not work when quantity reached 0
- **Cart counter** showed the number of products, not total quantity
- **Total price** ignored quantities
- **Discount** was added instead of subtracted, and was a fixed $10 instead of 10%
- **Order submission** did not reset the discount and allowed an empty cart
- **Cart panel** opened from the wrong side in RTL and was reachable by keyboard when closed
- **Accessibility**: missing aria-labels, Escape key support and overlay

Every fix is documented in `BUG_REPORT.md` with the cause, the solution and how I tested it.

## What I Learned
- Debugging by reading code and testing step by step
- Working with arrays, DOM events and localStorage
- Handling RTL layouts and accessibility basics

## Technologies
HTML5, CSS3, Bootstrap 5.3, JavaScript (ES6)
