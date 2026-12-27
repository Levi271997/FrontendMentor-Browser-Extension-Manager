# Frontend Mentor - Browser extensions manager UI solution

This is a solution to the [Browser extensions manager UI challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/browser-extension-manager-ui-yNZnOfsMAp).

![Desktop view of the extensions manager in the light theme](./screenshot.png)

- Live site: [levi271997.github.io/FrontendMentor-Browser-Extension-Manager](https://levi271997.github.io/FrontendMentor-Browser-Extension-Manager/)
- Code: [github.com/Levi271997/FrontendMentor-Browser-Extension-Manager](https://github.com/Levi271997/FrontendMentor-Browser-Extension-Manager)

## The challenge

Users should be able to:

- Toggle extensions between active and inactive states
- Filter active and inactive extensions
- Remove extensions from the list
- Select their color theme
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

## Built with

- Semantic HTML5 markup
- CSS custom properties, Flexbox and CSS Grid
- Mobile-first workflow
- Vanilla JavaScript, with no frameworks or build step

## Running it locally

Download or clone the repository and open `index.html` in a browser. There is nothing to install.

## How it works

- **Themes are only variables.** Each theme sets the same list of CSS custom properties, so almost no component needs its own dark styles. The first visit follows the computer's setting, and the choice is remembered after that.
- **Cards are created once** from an HTML `<template>`. Filtering only hides and shows them.
- **Keyboard focus is never lost.** When a card disappears, because it was removed or no longer matches the filter, focus moves to the next card and screen readers hear what changed.
- **The data lives in `data.js`**, a copy of the challenge's `data.json`. Browsers block loading JSON when a page is opened straight from a folder, and this keeps that working.

Toggles and removed extensions reset when the page is reloaded.

## Author

- GitHub - [@Levi271997](https://github.com/Levi271997)

## Credits

Challenge, design and images by [Frontend Mentor](https://www.frontendmentor.io). The [Noto Sans](https://fonts.google.com/noto/specimen/Noto+Sans) font is used under the [SIL Open Font License](./assets/fonts/OFL.txt).
