# Shopfront: E-Commerce Storefront

A responsive storefront built with React, using product data from the [Fake Store API](https://fakestoreapi.com).

## Features
- Product grid with image, title, price and rating
- Case-insensitive title search, category filter and price sorting
- Product details page
- Cart with quantity controls, removal, item totals and grand total
- Cart badge and LocalStorage persistence
- Loading, error, empty and 404 states

## Technology stack
React, Vite, React Router DOM, Context API, Fetch API, LocalStorage, plain CSS, Git/GitHub.

## Folder structure
```
src/
  components/  Navbar, Footer, ProductCard, SearchBar, CategoryFilter, SortFilter, Loader
  pages/       Home, ProductDetails, Cart, NotFound
  context/     CartContext.jsx
  useFetch.js  App.jsx  main.jsx  App.css
```

## Installation
Requires Node.js 18 or newer.
```bash
npm install
npm run dev
```
Production build: `npm run build`, then `npm run preview`.

## Screenshots
### Desktop
_Add screenshot: `screenshots/desktop.png`_

### Mobile
_Add screenshot: `screenshots/mobile.png`_

## Links
- Live deployment: `YOUR_LIVE_URL`
- GitHub repository: `YOUR_GITHUB_REPO_URL`

## GitHub upload
Create an empty repository on GitHub, then run:
```bash
git init
git branch -M main
git add <files for this step>
git commit -m "<message>"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```
Suggested commit messages:
1. `chore: initialize React project with Vite`
2. `feat: set up React Router and pages`
3. `feat: add navbar and footer`
4. `feat: integrate Fake Store API`
5. `feat: add product cards`
6. `feat: add product search`
7. `feat: add category filtering`
8. `feat: add price sorting`
9. `feat: add product details page`
10. `feat: add cart context`
11. `feat: add cart quantity and removal`
12. `feat: persist cart in LocalStorage`
13. `style: add responsive styling`
14. `docs: add README and final cleanup`

## Vercel deployment
Import the GitHub repository at vercel.com (framework: Vite, build command `npm run build`, output `dist`), or run:
```bash
npx vercel
npx vercel --prod
```
`vercel.json` rewrites all routes to `index.html`, so refreshing `/cart` or `/product/1` works.

## AI usage disclosure
The code and documentation in this project were generated with Claude, an AI assistant by Anthropic. Review and test it, and follow your course's rules on AI use.
