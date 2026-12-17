# Nikita Patidar — Developer Portfolio

A modern, responsive, single-page portfolio for a **Java Full Stack Developer | Python | AI/ML Enthusiast**, built with **React 18 + Vite**, plain **CSS3** and **JavaScript** (no UI or animation libraries).

**Features:** dark/light mode · smooth scrolling · scroll-reveal animations · interactive skill categories · project cards linking to GitHub · validated contact form · resume download · mobile slide-in menu · back-to-top button · SEO meta tags · keyboard & screen-reader accessibility · respects "reduce motion" settings.

---

## 1. Tech stack (and why)

| Technology | Why it's used |
|---|---|
| **React 18** | Splits the page into small, reusable components (`Hero`, `Skills`, `ProjectCard`…). |
| **Vite** | Modern build tool: instant dev server and small, optimised production builds. (Create React App is deprecated.) |
| **CSS3 with custom properties** | All colours live in variables, so light/dark mode is just swapping one attribute. |
| **IntersectionObserver API** | Built-in browser API used for scroll-reveal animations and active-nav highlighting — no animation library needed. |
| **Inline SVG icons** | ~30 icons in one tiny file instead of a large icon package. |

**Why no React Router?** The portfolio is a single page of sections. Navigation uses `#anchor` links with smooth scrolling, which is simpler, faster and works with any static host.

---

## 2. Folder structure

```
Portfolio/
├── index.html                 # HTML shell + SEO meta tags + theme pre-loader
├── package.json               # scripts & dependencies
├── vite.config.js             # Vite config (base './' = works in any sub-folder)
├── .npmrc                     # makes `npm install` always include dev tools (Vite)
├── public/                    # files copied as-is to the website
│   ├── favicon.svg
│   └── resume.pdf             # ← REPLACE with your real resume
└── src/
    ├── main.jsx               # entry point: renders <App/>
    ├── App.jsx                # page layout: lists all sections in order
    ├── data/
    │   └── portfolioData.js   # ★ ALL your content lives here — edit this file
    ├── components/
    │   ├── Navbar.jsx         # sticky nav, active link, mobile menu, theme toggle
    │   ├── Hero.jsx           # intro, headline, CTA buttons, avatar
    │   ├── About.jsx
    │   ├── Skills.jsx         # category tabs + skill cards
    │   ├── Projects.jsx       # technology filter
    │   ├── ProjectCard.jsx    # one reusable project card
    │   ├── Education.jsx      # timeline
    │   ├── DSA.jsx            # topics + coding-platform links
    │   ├── Certifications.jsx # certificate & achievement slots
    │   ├── Contact.jsx        # validated contact form
    │   ├── Footer.jsx
    │   ├── BackToTop.jsx
    │   ├── SocialLinks.jsx    # reusable GitHub / LinkedIn / Email icons
    │   ├── SectionHeader.jsx  # reusable section title
    │   ├── Reveal.jsx         # reusable scroll-reveal wrapper
    │   └── Icon.jsx           # inline SVG icon set
    ├── hooks/
    │   ├── useTheme.js        # light/dark mode + localStorage
    │   └── useActiveSection.js# which section is on screen
    ├── utils/
    │   └── validateContact.js # form validation rules (plain function)
    └── styles/
        ├── global.css         # colours, buttons, cards, chips, animations
        └── sections.css       # layout of each section + responsive rules
```

---

## 3. Run locally

**Requirements:** [Node.js](https://nodejs.org) 18 or newer (`node -v` to check).

```bash
cd Portfolio
npm install        # first time only — downloads React & Vite into node_modules
npm run dev        # starts the dev server → open http://localhost:5173
```

The page reloads automatically when you save a file. Press `Ctrl + C` to stop.

Other commands:

```bash
npm run build      # creates the optimised website in the dist/ folder
npm run preview    # serves dist/ at http://localhost:4173 to check the final build
```

> **Note:** this computer's npm is configured to skip dev dependencies (`omit=dev`). The project's `.npmrc` (`include=dev`) overrides that, so `npm install` still installs Vite. If you ever see `'vite' is not recognized`, run `npm install --include=dev`.

---

## 4. Update your details

Almost everything is in **`src/data/portfolioData.js`**. Search for `PLACEHOLDER` to find what to replace.

| What | Where in `portfolioData.js` |
|---|---|
| Name, roles, headline, intro, objective | `personal` |
| GitHub, LinkedIn, Email | `socials` |
| About paragraphs & highlight boxes | `about` |
| Skills | `skillCategories` |
| Projects (name + GitHub link) | `projects` |
| Education entries | `education` |
| LeetCode / HackerRank profiles | `dsa.platforms` (fill `url` and `handle`) |
| Certificates & achievements | `certifications`, `achievements` |
| Contact form email service | `contactConfig.formEndpoint` |

**Still to fill in:** your email address (`socials.email`), the Google Drive Clone GitHub link, your HackerRank profile URL, your real resume PDF and, optionally, a profile photo.

### Profile photo
1. Put your photo in `public/`, e.g. `public/profile.jpg` (square, ~600×600px).
2. In `portfolioData.js` set `profileImage: './profile.jpg'`.
   Leave it as `''` to keep the "NP" initials avatar.

### Resume
Replace `public/resume.pdf` with your real resume and **keep the file name** `resume.pdf`. The download is saved as `Nikita_Patidar_Resume.pdf` (change `resumeFileName` to rename it).

### Projects
Project cards show **only the name**. Clicking a card opens its GitHub repository in a new tab.

**Add the Google Drive Clone link** when it's ready. Find this line in `portfolioData.js`:
```js
{ name: 'Google Drive Clone', githubUrl: '' }, // PLACEHOLDER
```
and paste the URL between the quotes:
```js
{ name: 'Google Drive Clone', githubUrl: 'https://github.com/Nikita-p11/your-repo-name' },
```
While `githubUrl` is empty, the card shows "Link coming soon" and isn't clickable, so there's never a broken link.

**Add a new project:** copy any line in the `projects` list and change the name and link.

### Add a certification or achievement
Add a line to `certifications` (or `achievements`). `link` is optional; set it to show a clickable credential link.

```js
{ title: 'Java SE 17 Developer', issuer: 'Oracle', link: 'https://...' },
```

### Add your HackerRank profile
In `dsa.platforms`, fill in the HackerRank entry:
```js
{ name: 'HackerRank', url: 'https://www.hackerrank.com/profile/your-username', handle: 'your-username', note: 'Coding practice' },
```

### Change colours
Edit the variables at the top of `src/styles/global.css` (`--blue`, `--purple`, `--bg`, …). Both themes are defined there.

---

## 5. Make the contact form send email

Out of the box, **Send Message** opens the visitor's email app with the message pre-filled (a `mailto:` link), so it works with zero setup.

To receive messages directly in your inbox:

**Option A: Formspree (free, about 2 minutes)**
1. Sign up at <https://formspree.io> and create a new form.
2. Copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
3. In `portfolioData.js` set:
   ```js
   export const contactConfig = { formEndpoint: 'https://formspree.io/f/abcdwxyz' };
   ```
4. The form now POSTs `{ name, email, subject, message }` as JSON and shows a success or error message.

**Option B: your own Spring Boot backend.** Create an endpoint that accepts the same JSON and sends mail with `JavaMailSender`, enable CORS for your portfolio domain, and put its URL in `formEndpoint`:

```java
@RestController
@CrossOrigin(origins = "https://your-portfolio-domain")
public class ContactController {
    private final JavaMailSender mail;
    public ContactController(JavaMailSender mail) { this.mail = mail; }

    record ContactRequest(String name, String email, String subject, String message) {}

    @PostMapping("/api/contact")
    public ResponseEntity<Void> send(@RequestBody ContactRequest req) {
        SimpleMailMessage msg = new SimpleMailMessage();
        msg.setTo("your.email@example.com");
        msg.setReplyTo(req.email());
        msg.setSubject("[Portfolio] " + req.subject());
        msg.setText(req.name() + " <" + req.email() + ">\n\n" + req.message());
        mail.send(msg);
        return ResponseEntity.ok().build();
    }
}
```

Always validate input on the server as well. The browser-side checks in `validateContact.js` are for user experience only.

---

## 6. Upload to GitHub

> This `Portfolio` folder is currently inside a git repository that starts at your Windows user folder. Give the portfolio **its own** repository by running `git init` inside the `Portfolio` folder, as below.

1. Create an **empty** repository on GitHub (no README), e.g. `portfolio`.
2. In a terminal inside the `Portfolio` folder:

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

`node_modules/` and `dist/` are excluded by `.gitignore`. Never commit them.

---

## 7. Deploy (free options)

### Vercel (recommended, easiest)
1. Go to <https://vercel.com>, sign in with GitHub, click **Add New → Project** and pick your repository.
2. Vercel detects Vite automatically (Build: `npm run build`, Output: `dist`). Click **Deploy**.
3. Every `git push` to `main` redeploys the site automatically.

### Netlify
Import the repository at <https://app.netlify.com>, using build command `npm run build` and publish directory `dist`.

### GitHub Pages
1. `npm install -D gh-pages`
2. Add to the `"scripts"` in `package.json`: `"deploy": "vite build && gh-pages -d dist"`
3. Run `npm run deploy`.
4. On GitHub, go to **Settings → Pages** and choose the `gh-pages` branch. The site is then at `https://<username>.github.io/portfolio/`.

(`base: './'` in `vite.config.js` already makes the site work from a sub-folder.)

After deploying, put the live URL on your resume, LinkedIn and GitHub profile.

---

## 8. Key code decisions (beginner-friendly)

- **Data separated from UI.** Components only *display* what's in `portfolioData.js`, so updating content never risks breaking layout code.
- **Reusable components.** `ProjectCard`, `SectionHeader`, `Reveal` and `SocialLinks` are written once and used in many places.
- **Theme without a flash.** A tiny script in `index.html` sets the theme *before* React loads, so a light-mode visitor never sees a dark flash. `useTheme` then keeps it in `localStorage`.
- **Animations are cheap and optional.** Only `opacity`/`transform` are animated (GPU-friendly), each element animates once, and everything is turned off for users with "reduce motion" enabled.
- **Accessibility.** Skip-to-content link, visible focus outlines, `aria-label`s on icon buttons, `aria-pressed` on filters, `aria-expanded` on the menu, Escape closes the menu, form errors are linked to their inputs, and focus moves to the first invalid field.
- **No fake data.** No skill percentages, invented certificates or demo links, only placeholders that you replace.
