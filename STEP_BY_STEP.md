# Sk Zaid Portfolio — Studio Edition

Start here. This ZIP includes the updated source code, not just a list of suggestions.

## 1. Open your upgraded portfolio

1. Keep a backup of your original portfolio.
2. Extract this ZIP into a new folder.
3. In VS Code, open the extracted `sk-zaid-portfolio-pro` folder containing `package.json`.
4. Install a current Node.js LTS release if Node is not installed.
5. Open the VS Code terminal and run:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local address printed in your terminal. On macOS/Linux, use `npm` instead of `npm.cmd`. Do not double-click `index.html`: this React project needs the Vite server.

## 2. Add your real contact information

Open `src/profile.js`. Fill in `email`, `github` and `linkedin` using your own details. Leave unavailable fields empty. The site hides empty links; it does not send visitors to fake profiles. Adding an email enables the email link and copy button. Copying generally requires HTTPS or localhost; selecting the address still works if clipboard access is denied.

Your name in the hero, biography, university and location remain in `src/App.jsx`. Confirm all details before publishing. These were retained from the supplied portfolio. The `name` field in `profile.js` is informational; edit the visible name in `App.jsx` and title in `index.html` together.

## 3. Replace concept art with real evidence

Save your own screenshots as:

- `public/images/temple-runner.jpg`
- `public/images/meter-reading.jpg`

Use landscape screenshots, ideally 1200 × 900 and below 300 KB. The site uses them automatically after reload. Without screenshots, designed illustrations remain visible with the label **ILLUSTRATIVE CONCEPT**. The meter numbers/chart are decorative examples, not accuracy results or real readings.

For the most attractive result, capture a colourful gameplay scene and a clean meter-reading interface rather than a full desktop screenshot.

## 4. Make project cards convincing

At the top of `src/App.jsx`, find `const projects`.

For each project:

1. Set `link` to a real repository or demo URL. An empty value hides the link.
2. Update `description` with what the project currently does.
3. Update `idea` with the problem and your approach.
4. Replace `next` with your actual next milestone.
5. Adjust `stack` and `focus` to match your contribution.

Visitors can expand **Inside the project** to read the idea and next milestone. The current wording describes explorations, not invented accomplishments. Once measured, add real results with context: dataset size, testing conditions, reading accuracy or gameplay feedback. Never invent skill percentages, testimonials or download counts.

## 5. Tune the appearance

- Try the three colour swatches below the hero. The selection is remembered in the visitor's browser when storage is available.
- Change the starting palette and styling in `src/index.css`. The Studio Edition styles are grouped at the end.
- Use **Pause motion** to stop animations. System reduced-motion preferences are also respected.
- Keep the short hero description and two clear calls to action. More effects will usually help less than better project screenshots.

Included: custom runner and meter concept previews, cleaner cards, discipline strip, accent selection, section-aware navigation, keyboard focus styles, skip link, mobile Escape-to-close menu, copy-email feedback, back-to-top control, and favicon. Particle animation pauses when the tab is hidden.

## 6. Add the next meaningful upgrades

Do these one at a time, after the basics above:

1. **Playable evidence:** add a short gameplay recording and a working game demo when available. Give video controls and a poster image; avoid autoplay audio.
2. **One detailed case study:** explain problem → your contribution → implementation → testing → lessons, with genuine screenshots.
3. **Resume:** add your real PDF under `public/`, then a clearly labelled download link. No fabricated resume is included.
4. **Creative gallery:** replace repeated abstract artwork with 3–6 of your own Blender renders and captions describing your contribution.
5. **Share preview:** add a real social preview image and absolute `og:image`/`og:url` values in `index.html` after you know the published address.

A real contact form requires a service or backend. This version uses email links and does not pretend to submit a message.

## 7. Check before sharing

```powershell
npm.cmd run build
npm.cmd run preview
```

Open the preview address from the terminal. Check:

- Phone, tablet and desktop layouts; no sideways scrolling.
- Menu open/close, Escape, section links, project details and back-to-top.
- All three accent colours, reload persistence, and Pause motion.
- Keyboard-only navigation and your operating system's reduced-motion setting.
- Real email/profile/repository links and screenshot loading.
- Biography and project claims match your actual work.

For a static hosting service that supports Vite, use build command `npm run build` and output folder `dist`. If hosted under a subdirectory, configure Vite's base and adapt root-relative image/favicon paths first.

## Validation in this delivery

Dependency installation was blocked by this workspace's network policy (npm registry returned HTTP 403). Consequently the production build and live React interaction checks could not be completed here. Run the commands above locally before deployment. The source and CSS were reviewed; this is not a claim of a passing build.
