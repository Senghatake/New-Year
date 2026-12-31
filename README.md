# A Little Surprise for Vontey (New Year 2027)

A romantic, interactive New Year 2027 surprise website built with pure **HTML5, CSS3, and Vanilla JavaScript** — no React, no build tools, and no external JavaScript libraries required.

## Project Files

- `index.html` — Page structure, opening screen, envelope experience, Our Little Dreams, New Year Wish, Final Surprise, and QR code keepsake section.
- `style.css` — Luxury romantic design system (`#4A1025`, `#E8A0B4`, `#F8DDE5`, `#FFF7F0`, `#D8B477`), responsive mobile-first layout, 3D envelope animations, rose petals, and `prefers-reduced-motion` support.
- `script.js` — Ambient twinkling stars, drifting rose petals, floating heart bursts, gentle Web Audio music box (no autoplay), envelope & letter reveal animation, romantic fireworks canvas, replay control, and a self-contained ISO/IEC 18004 QR code generator with high-resolution PNG download.
- `src/assets/images/` — Optional background and dream photography. The website uses relative paths (`./src/assets/images/...`) so it works on GitHub Pages project URLs, and includes graceful CSS fallbacks if any image is omitted.
- `README.md` — Setup, GitHub Pages deployment, QR code, and mobile testing guide.

---

## Step 1: Set Up Your GitHub Repository

1. Create a free account (or sign in) at [github.com](https://github.com).
2. Click the **+** button in the top-right corner and select **New repository**.
3. Name your repository something memorable, for example: `for-vontey-2027`.
4. Set visibility to **Public** (required for free GitHub Pages hosting).
5. Leave **Add a README file** unchecked and click **Create repository**.
6. Upload your project files (`index.html`, `style.css`, `script.js`, `README.md`, and the `src/` folder containing the images):
   - **Option A (Browser upload):** Click **uploading an existing file**, drag and drop `index.html`, `style.css`, `script.js`, `README.md`, and the `src` folder into GitHub, then click **Commit changes**.
   - **Option B (Git CLI):**
     ```bash
     git init
     git add index.html style.css script.js README.md src/
     git commit -m "Initial commit: New Year 2027 surprise for Vontey"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/for-vontey-2027.git
     git push -u origin main
     ```

---

## Step 2: Deploy Free with GitHub Pages

1. Open your repository on GitHub and go to **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Under **Branch**, choose **`main`** and folder **`/ (root)`**.
5. Click **Save**.
6. Wait 1–3 minutes for GitHub Pages to publish your site. Refresh the **Settings → Pages** page until you see the green banner showing your live link.

---

## Step 3: Get Your Public Website URL

Once published, GitHub Pages displays your public URL in the format:

```text
https://YOUR-USERNAME.github.io/for-vontey-2027/
```

Open that URL in your browser to confirm everything loads cleanly.

---

## Step 4: Replace the Placeholder URL & Download Your High-Res QR Code

1. Open `script.js` in your repository (or local editor) and update `publicUrl` near the top:
   ```js
   const SITE_CONFIG = {
     placeholderUrl: "https://YOUR-USERNAME.github.io/for-vontey-2027/",
     publicUrl: "https://your-real-username.github.io/for-vontey-2027/",
   };
   ```
2. Commit and push the updated `script.js` (wait ~1 minute for GitHub Pages to refresh).
3. Open your live website and scroll to the **Scan to Keep This Moment** section at the bottom.
4. Confirm the URL input matches your published GitHub Pages address (or tap **Use Current URL** and **Update QR**).
5. Tap **Download High-Res QR** to save `vontey-new-year-2027-qr.png` — a crisp `1600×1900` printable keepsake card ready to share, print, or tuck inside a real gift.

---

## Step 5: Test on Android and iPhone

1. **QR Scan Test:**
   - **iPhone:** Open the default **Camera** app, point at the downloaded QR card, and tap the yellow Safari link banner.
   - **Android:** Open the **Camera** app or Google Lens, point at the QR card, and tap the link preview.
2. **Check Every Interaction:**
   - Opening screen loads cleanly with the glowing heart, petals, and **Open Your Surprise** button with zero horizontal scroll.
   - Music does **not** autoplay on load; tapping **Play Music** starts the gentle music-box melody, and **Pause Music** stops it smoothly.
   - Tapping the envelope breaks the wax seal, opens the flap, slides out the card, and reveals the full letter smoothly.
   - Tapping **Show full letter** displays every paragraph immediately; **Replay letter animation** replays the reveal.
   - Every dream card's **Keep this wish** button toggles state and triggers floating hearts.
   - Tapping **Reveal My Message** unveils the final message and launches the romantic fireworks animation.
   - Tapping **Replay Surprise** resets the experience back to the opening screen cleanly.
3. **Reduced Motion Check (Optional):**
   - Enable *Reduce Motion* (iPhone: Settings → Accessibility → Motion) or *Remove animations* (Android: Settings → Accessibility) to confirm all content stays fully readable and calm.

---

Made with love by Seng (ST) for Vontey. Happy New Year 2027!
