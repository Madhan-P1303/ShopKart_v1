# ShopKart E-Commerce Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern e-commerce platforms (Shopify, Amazon, Etsy) while maintaining simplicity for a student-level project. Focus on clean layouts, intuitive navigation, and professional product presentation.

## Core Design Principles

1. **Clear Visual Hierarchy**: Products and CTAs should be immediately identifiable
2. **Trust & Professionalism**: Clean, uncluttered interfaces that inspire confidence
3. **Efficiency**: Streamlined checkout flow with minimal friction
4. **Product-First**: Visual emphasis on product imagery and information

## Typography

**Font Families** (via Google Fonts):
- Headings: Inter (600, 700)
- Body: Inter (400, 500)
- Price/Numbers: Inter (600)

**Hierarchy**:
- Page Titles: text-3xl to text-4xl font-bold
- Section Headers: text-2xl font-semibold
- Product Names: text-lg font-medium
- Body Text: text-base
- Captions/Labels: text-sm text-gray-600
- Prices: text-xl to text-2xl font-semibold

## Layout System

**Spacing Scale**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Component padding: p-4 to p-6
- Section spacing: py-12 to py-20
- Card spacing: p-6
- Form fields: p-3

**Container Widths**:
- Main container: max-w-7xl mx-auto
- Narrow content: max-w-4xl mx-auto
- Forms/Checkout: max-w-2xl mx-auto

**Grid Layouts**:
- Product Grid: grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6
- Cart Items: Single column with horizontal cards
- Dashboard Tables: Full-width responsive tables

## Component Library

### Navigation Header
- Sticky top navigation: bg-white shadow-sm
- Logo (left), Search bar (center), Cart icon + Profile (right)
- Search bar: Prominent, rounded, with icon
- Cart badge: Small circular indicator showing item count
- Height: h-16 to h-20

### Product Cards
- White background with subtle shadow
- Product image: aspect-square, object-cover
- Image container: rounded-lg overflow-hidden
- Content section: p-4
- Star ratings: Yellow stars with gray unfilled
- Price: Large, bold, primary position
- Add to Cart button: Full-width, rounded-lg, primary color
- Hover state: Subtle lift (shadow-lg)

### Buttons
**Primary CTA** (Checkout, Place Order, Add to Cart):
- bg-blue-600 hover:bg-blue-700
- text-white font-medium
- Rounded: rounded-lg
- Padding: px-6 py-3
- Full-width on mobile, auto on desktop

**Secondary** (Save for Later, Cancel):
- border border-gray-300
- text-gray-700
- Same sizing as primary

**Icon Buttons** (Remove, Edit):
- Circular or square
- Ghost style with hover bg-gray-100

### Forms
- Input fields: border border-gray-300 rounded-lg p-3
- Focus state: ring-2 ring-blue-500
- Labels: text-sm font-medium mb-2
- Error states: border-red-500 with red error text
- Spacing between fields: space-y-4

### Shopping Cart
- Cart items: Horizontal cards with image (left), details (center), actions (right)
- Quantity selector: Bordered number input with +/- buttons
- Remove button: Text-based link in red
- Cart summary: Sticky sidebar on desktop, bottom section on mobile
- Dividers between items: border-b border-gray-200

### Order Status
- Status badges: Rounded pills with appropriate colors
  - Pending: bg-yellow-100 text-yellow-800
  - Confirmed: bg-blue-100 text-blue-800
  - Shipped: bg-purple-100 text-purple-800
  - Delivered: bg-green-100 text-green-800
- Progress timeline: Horizontal stepper with connected lines

### Dashboard/Tables
- Clean table headers: bg-gray-50 font-semibold
- Alternating row colors: even:bg-gray-50
- Action buttons: Small, icon-based or text links
- Pagination: Bottom-aligned, simple numbered layout

## Page-Specific Guidelines

### Homepage
- Hero Section: Full-width banner with featured promotion (h-96)
- Search bar: Prominent, centered or in header
- Product grid: 4 columns desktop, 2 tablet, 1 mobile
- Category cards: 3-4 large cards before product grid

### Product Detail
- Two-column layout: Image gallery (left 50%), Details (right 50%)
- Image: Large main image with thumbnail gallery below
- Quantity selector: Inline with Add to Cart
- Tabs for Description/Reviews: border-b navigation

### Checkout
- Progress indicator: 3-step horizontal stepper at top
- Form sections: Clear section headers, grouped fields
- Order summary sidebar: Sticky, showing cart items and totals

### Seller Dashboard
- Sidebar navigation: Fixed left sidebar (w-64)
- Main content: Full-width tables and forms
- Stats cards: Grid of 3-4 cards with icons and numbers

## Images

Use placeholder images via Unsplash for:
- **Hero Section**: Full-width lifestyle shopping image (1920x800px)
- **Product Images**: Square format (800x800px) showing products in clean, white backgrounds
- **Category Cards**: Rectangular banners (600x400px)
- **Empty States**: Illustrations for empty cart, no orders

Placement: Hero on homepage, product grids everywhere, category showcases

## Icons
Use Heroicons (via CDN) for all interface icons:
- Shopping cart, search, user profile, heart (wishlist)
- Plus/minus for quantity
- Trash for delete
- Edit pencil, eye for view
- Status checkmarks

## Accessibility
- All buttons with clear focus states (ring-2)
- Sufficient color contrast ratios
- Form labels properly associated
- Alt text on all product images
- Keyboard navigation support