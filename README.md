# The Quiet Shelf

The working bookstore project follows this path:

```text
Browser UI → Node.js API → compiled GnuCOBOL checkout
```

This is a demo only. It has no payment processing, customer accounts, or personal data. Inventory is held in the running Node process and resets when the server restarts. Checkout limits each title to three copies per order.

## Start Here

You do not need to install Visual Studio, Node.js, or COBOL on your computer. Work in GitHub Codespaces in your browser.

**First, the three GitHub words:**

- **Fork** means make your own copy of this project in your GitHub account.
- **Codespaces** is an online coding workspace that opens in your browser.
- **Pull** means get newer changes into a copy you already have. You do not need to pull to start.

**Do these steps in order:**

1. Open the [project repository](https://github.com/emaximus21/CobolwithUI_Coffeestore).
2. Click **Fork** near the top-right, then click **Create fork**. You now have your own copy.
3. Open your new fork. Click **Code → Codespaces → Create codespace on main**. Make sure you are on your fork, not the original repository.
4. Wait for setup to finish. It installs Node.js and GnuCOBOL and compiles the COBOL program automatically.
5. In the Codespaces terminal, type `npm start` and press Enter.
6. Open port `4173` when Codespaces offers it, or select port `4173` in the **Ports** tab.

The hosted lesson and browser preview are optional. GitHub Pages cannot run the Node API or COBOL, so use your Codespace for the real checkout.

## If You Edit COBOL

After changing `backend/shop.cbl`, rebuild it before testing:

```sh
npm run build:cobol
```

Then restart the app with `npm start`. Check `GET /api/status` to confirm that the compiled COBOL program is connected. If `cobc` is missing, use **Codespaces: Rebuild Container** from the Command Palette.

## Classroom Stages

1. **UI:** work in `index.html`, `styles.css`, and `app.js`. The browser loads books from the API, keeps basket changes local, and submits the basket only when Place order is selected. Opening `index.html` directly is a labeled browser-only preview; its checkout is disabled.
2. **API:** work in `server.js`. The Node server binds to `0.0.0.0:4173`, serves the UI, validates the request shape, and passes the current catalog, stock, and quantities to the COBOL executable. It updates stock only after a valid COBOL result.
3. **COBOL:** work in `backend/shop.cbl`. It validates the three-copy limit and available stock, calculates per-book subtotals and the order total in centavos, and returns a machine-readable result to the API. Rebuild with `npm run build:cobol`.

## Catalog

The catalog is maintained in `catalog.js` and shared by the browser and API. It contains 105 books across seven genres, with 50 copies per title and every price between ₱700 and ₱1,500. Each title shows its author, description, price, and current stock; orders use Philippine pesos. Matching cover thumbnails are linked from Open Library where available.

Adding an item changes only the basket. Stock changes after a successful checkout response.

## API Contract

- `GET /api/status` runs the compiled COBOL health check. A connected response is `{"api":"connected","cobolConnected":true}`. If the executable is missing or fails, the API reports an error and build instructions; it never replaces COBOL calculations with JavaScript.
- `GET /api/products` returns `{ "products": [{ "id", "name", "author", "category", "description", "priceCents", "stock" }] }`.
- `POST /api/checkout` accepts `{ "items": [{ "id": "hunger-games", "quantity": 2 }] }`. Each quantity must be from 1 to 3; larger quantities are rejected.
- `POST /api/reset` restores the starting stock for all products and returns the refreshed product list. The Reset stock button uses this route, so the browser and API stay in sync.
- A successful order returns receipt `items` with COBOL-calculated quantities and line subtotals, updated `products`, and the COBOL-calculated `totalCents`. For two copies of The Hunger Games the response has stock `48` and total `179800` centavos (₱1,798.00).
- Invalid requests return `400`; stock conflicts return `409`; an unavailable COBOL executable returns `503`. Failed orders do not update stock.

The API and COBOL program exchange one fixed-width input record per catalog book (up to 105 books). Each record contains a signed six-digit quantity, eight-digit unit price in centavos, and six-digit stock. COBOL returns either an error or each book's remaining stock and calculated subtotal, followed by the calculated order total.

## Project Map

The default `main` branch is the working app. The separate `gh-pages` branch publishes the lesson site, so its files do not appear in the Codespaces project workspace.

- **UI:** `index.html`, `styles.css`, `app.js`, and `catalog.js`
- **API:** `server.js`
- **COBOL checkout:** `backend/shop.cbl`
- **Codespaces setup:** `.devcontainer/`