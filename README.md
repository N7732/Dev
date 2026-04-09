# The Insubordinate Teapot 🫖

> "Because sometimes your coffee just doesn’t want to cooperate."

## About The Project

Welcome to the **The Insubordinate Teapot**, a rebellious virtual teapot that refuses to serve coffee unless you perform a series of absurd rituals (or just get incredibly lucky). 

Click the "Brew Coffee" button and it might obey... or it might hit you with the legendary **HTTP 418: I'm a teapot!** error message. 

When the teapot gets insubordinate, chaos ensues. Buttons move, colors explode in an HSL randomized frenzy, and fonts rotate. It's the web equivalent of a toddler throwing a tantrum.

This project solves exactly *zero* real-world problems. But it guarantees a few laughs, a little chaos, and pays homage to the legendary HTCPCP (Hyper Text Coffee Pot Control Protocol).

## Why build this?

- **Anti-value**: Delightfully useless.
- **Creativity**: Chaotic UI coupled with (mock) AI-predicted teapot moods.
- **Humor**: Perfect for demonstrating how *not* to build user experiences, while having fun with CSS.

## Features Let Loose

1. **Retro Aesthetic**: Powered by fonts like `Comic Neue`, `Press Start 2P`, and `Courier New`. 
2. **The Ritual**: Type your plea to the teapot. If you don't say the right magic words ("sudo brew"), the teapot falls back to its unpredictable mood.
3. **The Chaos Engine**:
   - `CSS Keyframes` and layout shifting create a dizzying UI.
   - Elements are assigned randomly generated `hsl()` color palettes at aggressive intervals.
   - The button runs away from your click attempts until the teapot calms down.

## Folder Structure
```
insubordinate-teapot/
├── index.html               # Main landing page
├── README.md                # DEV post write-up
├── css/
│   ├── style.css            # Retro layout, initial colors
│   └── animations.css       # Wiggle, shake, chaos base animations
├── js/
│   ├── main.js              # Core brew button logic
│   └── chaos.js             # Button movement and color chaos
├── api/
│   └── gemini.js            # Defines the mood engine 
```

---
*Built for the DEV 418 Challenge (and because I really needed coffee).*
