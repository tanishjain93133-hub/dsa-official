# Visually Identical Standalone Projects Portfolio Page

This is a standalone, highly optimized, and visually identical clone of the **DSA Architects & Interiors Projects Portfolio** page.

It mimics the layout, styling, animations, hover effects, dark luxury theme, responsiveness, and exact 3D spherical carousel dome gallery of the original live site:
👉 [dsa-architects-and-interiors.vercel.app/portfolio](https://dsa-architects-and-interiors.vercel.app/portfolio)

---

## Directory Structure

```text
dsa-portfolio/
├── index.html        # Main HTML skeleton & layout sections
├── portfolio.css     # Clean precompiled Tailwind utility variables & 3D gallery styles
├── portfolio.js      # Projects data, category selectors, 3D math & lightbox logic
└── README.md         # Documentation & guide
```

---

## How to Run Locally

You do not need to install Node.js, `npm`, or any developer build tools! Since this page is built using high-performance vanilla JavaScript and optimized Tailwind v4 browser-rendering CDN, it can be launched directly:

1. **Double-click** `index.html` to open it instantly in your web browser.
2. Alternatively, run in PowerShell:
   ```powershell
   Start-Process "index.html"
   ```

---

## How to Customize Images

All project and gallery data is located inside the top of [portfolio.js](file:///C:/Users/Tanish%20Jain/.gemini/antigravity/scratch/dsa-portfolio/portfolio.js).

### 1. Swapping Project Images
Find the `projects` array in `portfolio.js` and modify the `src` and `alt` properties of each project item:
```javascript
const projects = [
  {
    id: "comm-dsa-04",
    src: "https://your-domain.com/path-to-image.jpg", // REPLACE with your image link
    alt: "A & A Wealth",
    category: "Commercial",
    description: "..."
  },
  ...
];
```

### 2. Swapping Dome Gallery (3D Carousel) Images
Find the `domeImages` array in `portfolio.js` and replace the Google Drive/Unsplash links with your own image URLs:
```javascript
const domeImages = [
  "https://your-domain.com/image1.jpg",
  "https://your-domain.com/image2.jpg",
  ...
];
```

---

## Workspace Setup

We recommend setting this folder as your active workspace in Antigravity so you can perform additional modifications smoothly.
