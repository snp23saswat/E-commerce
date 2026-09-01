# E-commerce

A front-end e-commerce web app built with React, featuring product browsing, a cart, checkout flow, and a few extra pages (stocks, news) alongside the standard shopping experience.

## Features

- **Home, Products, and Product Details** pages with routing via `react-router-dom`
- **Cart & Checkout** flow
- **Stocks** and **News** sections
- Form handling and validation with `react-hook-form` + `yup`
- Global state management via `zustand`
- API calls via `axios` and `@tanstack/react-query`
- Smooth animations with `framer-motion`, carousels with `swiper`
- Toast notifications via `react-toastify`
- Styled with **Tailwind CSS**
- Includes a local mock API server (`mock/server.js`, via Express) for development without a real backend

## Tech Stack

- **Frontend:** React 18, React Router
- **Styling:** Tailwind CSS
- **State/Data:** Zustand, TanStack Query, Axios
- **Forms:** React Hook Form + Yup
- **Build tool:** Vite

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended) and npm

### Installation

```bash
git clone https://github.com/snp23saswat/E-commerce.git
cd E-commerce
npm install
```

### Run the app

```bash
npm run dev
```

### Run with the mock API (frontend + local backend together)

```bash
npm run dev:mock
```

### Other scripts

```bash
npm run build      # production build
npm run preview    # preview the production build
npm run lint        # run ESLint
npm run mock:api    # run only the mock API server
```

## Project Structure (partial)

```
E-commerce/
├── src/
│   ├── pages/          # Home, Products, ProductDetails, Cart, Checkout, Stocks, News
│   ├── components/      # Navbar and shared UI components
│   └── App.jsx           # Route definitions
├── mock/
│   └── server.js         # Express mock API
└── package.json
```

## Notes

> Consider adding: what the products/data source is (mock vs. real API), any environment variables needed, and a couple of screenshots or a demo link once deployed.
