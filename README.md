# Frontend Mentor - Article preview component solution

This is a solution to the [Article preview component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [What I learned](#what-i-learned)
  - [Known trade-offs](#known-trade-offs)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

An article card with a share button. On mobile the share options cover the author row as a bar; from tablet up they open in a toast above the button.

### The challenge

Users should be able to:

- View the optimal layout for the component depending on their device's screen size
- See the social media share links when they click the share icon

### Screenshot

![Article preview card at desktop width with the share options open](./screenshot.jpg)

### Links

- Solution URL: [Article preview component on Frontend Mentor](https://www.frontendmentor.io/solutions/article-preview-card-with-sass-typescript-and-accessible-share-menu-nj5fTOx_2e)
- Repository URL: [github.com/Avi-E-Koenig/article-preview-component](https://github.com/Avi-E-Koenig/article-preview-component)
- Live Site URL: [avi-e-koenig.github.io/article-preview-component](https://avi-e-koenig.github.io/article-preview-component/)

## My process

Sizes, spacing and colors come from the Figma file, including its tablet frame. Where the Figma file and the starter JPGs differ (the mobile title, for example), I followed Figma.

### Built with

- Semantic HTML5 markup
- Sass (modules, tokens and mixins)
- TypeScript in strict mode, compiled to one ES module, with no framework
- CSS Grid and Flexbox
- Mobile-first layout with `em` breakpoints
- GitHub Actions to build and deploy to GitHub Pages

### Running it locally

The compiled CSS and JS are not committed, so build them first. The script is an ES module, which browsers block on `file://`, so the page needs a local server:

```bash
npm ci
npm run build
npm run serve
```

`npm run watch:css` and `npm run watch:js` rebuild on change.

### What I learned

**One set of share links, two layouts.** On mobile `.share` is not positioned, so the options anchor to the card and become a full-width bar. From tablet up `.share` gets `position: relative` and the same element becomes a toast above the button.

**Transitioning `visibility` can break the keyboard.** `visibility: hidden` keeps the closed links out of the tab order. With `visibility` in the opening transition too, the links were still hidden on the first frame, and a fast Tab skipped them. Now it only transitions on close:

```scss
.share__button[aria-expanded="true"] + & {
  visibility: visible;
  opacity: 1;
  transform: none;
  transition:
    opacity 0.2s,
    transform 0.2s;
}
```

**Closing is more than a second click.** The options also close with Escape (focus returns to the button), on an outside click, and when Tab leaves them. The open state lives only in the button's `aria-expanded`, and the styles read it from there, so what people see and what screen readers announce can't drift apart.

**rem spacing can work against large text.** With a 32px browser default font (200% text), the paddings, gaps and controls doubled too, and a 375px screen scrolled sideways by 96px. Mobile insets, the avatar and the buttons are now in px, so only the text grows. The share bar is anchored to the author row, so it covers the row at any height.

**Hover and focus states.** The share button uses its active colors on hover as well as when open, and the share icons fade to 70% opacity. Both rules sit inside `@media (hover: hover)`, so they don't stick after a tap on touch screens. Every link and button also has a visible `:focus-visible` outline for keyboard users.

### Known trade-offs

I kept the design's colors, and some text is below the 4.5:1 that WCAG AA asks for: the body text (4.04:1), the date (2.27:1) and the "Share" label on the dark background (3.33:1).

### Continued development

- Try the Popover API and CSS anchor positioning for the toast.
- Offer a higher-contrast palette with `prefers-contrast: more`.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I directed the work, chose Sass and TypeScript, and decided to follow the Figma file and its colors. Claude drafted the markup, Sass, TypeScript, workflow and this README, and read the exact values from the Figma file.
- Scripted checks covered mouse, Enter, Space, Escape, Tab and outside clicks in Chromium, WebKit and Firefox at three widths, plus a sweep from 320px to 1920px with 200% and 400% page zoom, landscape phones and 200% text. They caught the skipped links and the large-text overflow.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
