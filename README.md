# Growth Ecommerce Store Global – Admin Dashboard

React (Vite) single-page dashboard showing sales summary cards, a revenue chart and a transaction table with date/status filters. Responsive for desktop, tablet and mobile (Flexbox + Grid).

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Structure
```
src/
  components/  Sidebar, Header, SummaryCard, FilterBar, SalesChart, TransactionTable
  data/        transactions.js (mock JSON)
  styles/      global.css, layout.css, components.css
```

## Deploy
Import the repo in Vercel or Netlify (build: `npm run build`, output: `dist`).
