# ☕ Cosy Corner: Café Billing Web App

*Fresh, warm and made with love.*

A simple, responsive café billing application built with plain HTML, CSS and JavaScript. Pick items from the menu, manage your order and print a thermal-style receipt.

## Features

- Menu with prices, illustrations and country/style labels
- Add, increase, decrease and remove cart items
- Automatic item count, subtotal and grand total
- Printable 80mm receipt with date, time and bill number
- Responsive design for desktop and mobile
- No frameworks or dependencies, and works offline

## Menu

| Item         | Price |
|--------------|-------|
| Masala Chai  | ₹15   |
| Cold Coffee  | ₹50   |
| Veg Sandwich | ₹60   |
| Brownie      | ₹45   |
| Lemon Soda   | ₹30   |

## Project Structure

```
cosy-corner/
├── index.html   # Page structure and content
├── style.css    # Screen and print styling
└── script.js    # Menu data, cart logic and billing
```

## How to Run

1. Clone or download this repository.
2. Open `index.html` in any modern browser.

## Printing a Bill

1. Add items to your order.
2. Click **Print Bill**.
3. Select your thermal printer or **Save as PDF**.
4. Turn off **Headers and footers** for a clean receipt.

## Built With

- HTML5
- CSS3 (Flexbox, `@media print`, `@page`)
- JavaScript (ES6)
- Inline SVG illustrations
