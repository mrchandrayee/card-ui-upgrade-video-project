# Beginner to Pro Card UI Design — Video Recreation

Runnable HTML/CSS/JavaScript project based on the uploaded 14.7-second video.

## What the video shows
- Heading: **BEGINNER TO PRO CARD UI DESIGN**.
- Side-by-side product card comparison: **BASIC DESIGN** and **PRO DESIGN**.
- Product: AirPods Pro, price `$249`.
- Basic card: product image, name, “Wireless earbuds with noise cancellation.”, price and blue “Buy Now” button.
- Pro card: larger product image, “Trending” pill, circular favorite button, product name and price, “Adaptive audio with immersive sound.”, rating `4.8`, `2.1k Sales`, and dark “Add To Cart” CTA.
- Final frame: “SMALL DESIGN CHANGES BIG UI IMPACT 🚀” and “FOLLOW FOR MORE UI INSPIRATION”.

## Visible code fragments transcribed from the video
Basic CSS:
```css
.beginner-card {
  width: 300px;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 20px;
  overflow: hidden;
}

.beginner-btn {
  width: 100%;
  border: none;
  padding: 10px;
  background: #2563eb;
  color: #fff;
}
```

Pro CSS:
```css
.pro-card {
  border-radius: 24px;
  box-shadow:
    0 10px 25px rgba(0,0,0,.05),
    0 20px 50px rgba(0,0,0,.08);
}

.pro-card:hover img {
  transform: scale(1.05);
}

.cta {
  background: linear-gradient(90deg,#0f172a,#111827);
}
```

The video shows only partial code panels. These readable fragments and class names are retained; the complete HTML, responsive styling and JavaScript interactions are reconstructed around the visible design.

## Interactions added
- Pro product image gently scales on card hover.
- Favorite button toggles saved/unsaved state.
- Add To Cart and Buy Now show demo confirmation.
- Responsive two-card layout for smaller screens.

## Run locally
Open `index.html`, or run:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Notes
The product image is cropped from the supplied video frame and included locally as an asset. The cart and favorite actions are front-end demonstrations; no commerce backend, checkout, stock service or persistent user account is connected.
