# Forever Begins Today 💗

A premium, animated birthday-surprise website that transforms into a marriage proposal — built for **Shaan → Atika**.

Pure **HTML5 + CSS3 + Vanilla JavaScript**. No frameworks, no build step — just open it and it runs.

---

## 📁 Project Structure

```
birthday-surprise/
│── index.html
│── style.css
│── script.js
│── README.md
│── images/
│      photo.jpg      ← add your photo here
│── music/
│      song.mp3       ← add your song here
```

---

## 🖼️ How to Add the Photo

1. Choose the photo you want to appear in the **"A Moment I Cherish"** section.
2. Rename the file exactly to: `photo.jpg`
3. Place it inside the `images/` folder, replacing anything already there:
   ```
   birthday-surprise/images/photo.jpg
   ```
4. Refresh the page — the photo will appear inside the glowing glass frame automatically.
   - If the file is missing, the frame shows a soft placeholder heart instead of a broken image, so the site never looks broken.
   - If your photo is a `.png` or `.jpeg`, either rename it to `photo.jpg`, or open `index.html` and change:
     ```html
     <img src="images/photo.jpg" alt="Atika" id="hero-photo" ...>
     ```
     to match your file name (e.g. `images/photo.png`).

---

## 🎵 How to Add the Music

1. Pick the song you want playing in the background.
2. Rename it exactly to: `song.mp3`
3. Place it inside the `music/` folder:
   ```
   birthday-surprise/music/song.mp3
   ```
4. Refresh the page. Tap the floating circular button in the bottom-right corner to **play/pause** the music — browsers block autoplaying sound until the visitor interacts with the page, which is why it starts on tap rather than automatically.
5. When the "Blow the Candles" button is pressed, the music volume increases automatically (if it's already playing) to make the moment feel bigger.

If you'd rather use a different file name or format (`.wav`, `.ogg`), update this line in `index.html`:
```html
<audio id="bg-music" src="music/song.mp3" loop preload="none"></audio>
```

---

## ✨ What's Inside

- Animated loading screen with a glowing heart and progress bar
- Full-screen night-sky hero with twinkling stars, floating hearts, and rose petals
- Live countdown to **09 August**, switching to a celebration message on the day itself
- Glassmorphism photo frame with hover zoom and reflection
- Typing-animation love letter
- 10 animated "Reasons I Love You" cards with 3D hover tilt
- Scroll-triggered memory timeline
- Interactive animated birthday cake with flickering candles — "Blow the Candles" triggers confetti + fireworks
- Slow-fade cinematic transition into the proposal
- Ring animation + "Will You Marry Me?" proposal section (only **YES** and **Give Me A Hug** — no "No" button)
- On **YES**: heart explosion, fireworks, confetti, rose-petal burst, and a "She Said YES ❤️ — Forever Begins Today" celebration screen
- Custom cursor sparkle trail + soft mouse-follower ring (desktop only)
- Background music player with play/pause control
- Fully responsive: desktop, laptop, tablet, and mobile
- Respects `prefers-reduced-motion` for accessibility

---

## 🚀 How to Host on GitHub Pages

1. Create a new repository on GitHub (e.g. `forever-begins-today`).
2. Upload all the files/folders exactly as they are (`index.html`, `style.css`, `script.js`, `images/`, `music/`) to the repository root.
3. In your repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Select the branch (usually `main`) and folder `/ (root)`, then click **Save**.
6. Wait 1–2 minutes. GitHub will give you a live link that looks like:
   ```
   https://<your-username>.github.io/forever-begins-today/
   ```
7. Open that link — your surprise is live! Share it with her. 💗

---

## 🌐 How to Host on Netlify

**Option A — Drag & Drop (fastest):**
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `birthday-surprise` folder onto the page.
3. Netlify uploads it and instantly gives you a live URL (e.g. `https://random-name-123.netlify.app`).
4. Optional: click **Site settings → Change site name** to customize the link.

**Option B — From GitHub (auto-deploys on every update):**
1. Push the project to a GitHub repository (see steps above).
2. Log in to [Netlify](https://app.netlify.com) and click **Add new site → Import an existing project**.
3. Connect your GitHub account and select the repository.
4. Leave the build command empty and set the publish directory to `/` (root), since this is a static site with no build step.
5. Click **Deploy site**. Netlify will give you a live link within moments.

---

## 💡 Tips

- Test locally first by simply double-clicking `index.html`, or serve it with any local server (e.g. VS Code's "Live Server" extension) so the audio/photo load correctly.
- Keep `photo.jpg` reasonably sized (under 2–3 MB) so the page loads quickly.
- Keep `song.mp3` under a few minutes for a smoother first load — it streams in as it plays either way.

---

Made with ❤️ by Shaan, for Atika.
**Forever Begins Today.**
