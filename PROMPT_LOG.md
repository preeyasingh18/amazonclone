# Prompt Log — Amazon Clone

A running record of every prompt given to Claude in this project, with a short summary of what was done. New entries are appended at the bottom; earlier entries are never overwritten.

---

## Entry #1 — 2026-12-24 20:58 IST

**Prompt:**

> "Create a file called PROMPT_LOG.md in the root folder (C:\Amazonclone\PROMPT_LOG.md). From now on, every time I give you a prompt, automatically append a new entry to PROMPT_LOG.md before or after completing the task—do NOT overwrite previous entries. Each entry should include:
>
> Entry number & date/time
>
> My exact prompt (copied verbatim inside a blockquote)
>
> A short 1–2 line summary of what you did / which files were created or edited
>
> Status (e.g., Completed / Needs testing / Error fixed)
>
> Initialize PROMPT_LOG.md now with a clean title and log this prompt as Entry #1."

**Summary:** Created `PROMPT_LOG.md` in the project root with a title and this first entry. Saved a persistent memory note so the logging rule carries over to future sessions.

**Status:** Completed

---

## Entry #2 — 2026-12-24 21:00 IST

**Prompt:**

> "Also add this prompt-logging rule to CLAUDE.md in the project root so you remember to keep updating PROMPT_LOG.md automatically in future sessions."

**Summary:** Created `CLAUDE.md` in the project root with the prompt-logging rule and the entry format to follow.

**Status:** Completed

---

## Entry #3 — 2026-12-24 21:04 IST

**Prompt:**

> "I am a beginner building a simple e-commerce app inspired by Amazon. My React + Vite app is already running inside frontend/. Build a product listing page using dummy product data in frontend/src/data/products.js and a reusable ProductCard component in frontend/src/components/ProductCard.jsx. Each card should show an image, product name, price, short description, a 'View Details' button, and an 'Add to Cart' button. Keep styling simple and clean. After creating the files, briefly explain what each file does and how props and .map() work here."

**Summary:** Created `frontend/src/data/products.js` (8 dummy products), `frontend/src/components/ProductCard.jsx` and `ProductCard.css`. Replaced the Vite starter content in `frontend/src/App.jsx`, `App.css` and `index.css` with the product listing page and simple global styles.

**Status:** Completed — lint and build pass; needs a visual check in the browser

---

## Entry #4 — 2026-12-24 21:08 IST

**Prompt:**

> "Right now the product cards in frontend/src/data/products.js are showing plain grey text placeholders instead of real product photos. Replace the image URLs with real, working, free stock photo URLs (matching each product like headphones, smart watch, backpack, keyboard, bottle, running shoes, speaker, desk lamp). Verify the URLs actually load and keep the rest of the layout unchanged."

**Summary:** Replaced the 8 placeholder image URLs in `frontend/src/data/products.js` with Unsplash stock photos matching each product. No other files changed.

**Status:** Completed — all 8 URLs return HTTP 200 and each photo was viewed to confirm it matches its product

---

## Entry #5 — 2026-12-24 21:11 IST

**Prompt:**

> "Create a separate Node.js + Express backend inside backend/ (at the root next to frontend/). Initialize package.json, install express and cors, and create backend/server.js with a GET /api/products endpoint that returns the same 8 sample products as frontend/src/data/products.js (including their Unsplash image URLs). Add a start script, run the server, and tell me the URL to test it in my browser. Explain each part of server.js in simple terms."

**Summary:** Created `backend/` with `package.json` (express, cors, `npm start` script), `backend/server.js` (GET `/api/products`) and `backend/data/products.js` (copy of the 8 frontend products). Started the server on http://localhost:5000.

**Status:** Completed — endpoint tested and returns all 8 products; frontend not yet connected to it

---

## Entry #6 — 2026-12-24 21:23 IST

**Prompt:**

> "Help me connect my Express backend in backend/ to MongoDB Atlas using mongoose and dotenv. Create a Product model in backend/models/Product.js, create a .env file (and make sure .env and node_modules are in .gitignore so credentials never go to GitHub), and update GET /api/products to fetch products from MongoDB instead of hardcoded data. Also give me a simple seed script to insert the 8 sample products from backend/data/products.js into MongoDB. Pause and ask me for my MongoDB Atlas connection string—do not invent one."

**Summary:** Installed mongoose and dotenv. Created `backend/models/Product.js`, `backend/config/db.js`, `backend/seed.js` (`npm run seed`), `backend/.env` (empty `MONGO_URI`), `backend/.env.example`, and `.gitignore` files in `backend/` and the project root. Updated `backend/server.js` to read products from MongoDB.

**Status:** Waiting on user — code is written and syntax-checked, but untested against a real database until the Atlas connection string is added to `backend/.env`

---

## Entry #7 — 2026-12-24 21:36 IST

**Prompt:**

> "I will add my MONGO_URI to backend/.env later. For now, let's proceed with Step 5 (Connect Frontend & Backend):
>
> In backend/server.js, if MONGO_URI is empty, temporarily fall back to serving the 8 sample products from backend/data/products.js on GET /api/products (and log a note that it's using local fallback data). Once MONGO_URI is added later, it should automatically use MongoDB.
>
> In frontend/, install axios.
>
> Create a Vite env file frontend/.env with VITE_API_URL=http://localhost:5000 (and add frontend/.env.example, making sure .env is ignored by git).
>
> Create frontend/src/services/api.js using Axios to call GET /api/products.
>
> Update the product listing page in frontend/ to fetch products from the Express backend instead of importing frontend/src/data/products.js, with clean loading and error states.
>
> Restart the backend, verify the connection works, and explain in simple terms how the request flows from React → Express → (MongoDB/fallback)."

**Summary:** Backend: `server.js`, `config/db.js` and `seed.js` updated so an empty `MONGO_URI` serves fallback data from `data/products.js`. Frontend: installed axios, created `.env`, `.env.example` and `src/services/api.js`, updated `.gitignore`, and changed `src/App.jsx` / `App.css` to fetch from the backend with loading, error and empty states.

**Status:** Completed — backend restarted and returns 8 products (fallback data); lint and build pass; needs a visual check in the browser. MongoDB path still untested until `MONGO_URI` is added

---

## Entry #8 — 2026-12-25 19:14 IST

**Prompt:**

> Add routing with react-router-dom in frontend/ and create a separate Product Details page in frontend/src/pages/. Clicking 'View Details' on a product card should navigate to /products/:id. On the backend, add a GET /api/products/:id endpoint that fetches one product by ID from MongoDB (with basic error handling for invalid IDs). Display the product image, name, price, full description, and an 'Add to Cart' button. Explain how URL params work."

**Summary:** Frontend: installed react-router-dom; added `src/pages/ProductList.jsx`, `ProductDetails.jsx` (+ `.css`) and `NotFound.jsx`; `App.jsx` now holds the header and routes; `main.jsx`, `ProductCard.jsx`, `services/api.js`, `App.css`, `index.css` and `ProductCard.css` updated. Backend: added GET `/api/products/:id` to `server.js`.

**Status:** Completed — endpoint tested against MongoDB (200 for valid ids, 404 for missing, 400 for invalid); lint and build pass; needs a visual check in the browser

---

## Entry #9 — 2026-12-25 19:24 IST

**Prompt:**

> "Implement beginner-friendly, secure authentication across backend/ and frontend/. Create a User model in backend/models/User.js, hash passwords with bcryptjs, and add signup/login/logout endpoints using JWT (jsonwebtoken). Build simple Signup and Login pages in frontend/src/pages/, store the auth state cleanly, and show a Logout button when logged in. Keep secret keys in .env. Explain the signup, hashing, login, and logout flow simply."

**Summary:** Backend: installed bcryptjs, jsonwebtoken and cookie-parser; added `models/User.js`, `routes/authRoutes.js` (signup, login, logout, me) and `middleware/auth.js`; updated `server.js`, `.env` (generated `JWT_SECRET`, `CLIENT_URL`) and `.env.example`. Frontend: added `pages/Signup.jsx`, `pages/Login.jsx`, `pages/AuthForm.css`, `context/authContext.js` and `context/AuthProvider.jsx`; updated `services/api.js`, `App.jsx`, `App.css` and `main.jsx`.

**Status:** Completed — signup, login, logout and error cases tested against the live backend and MongoDB; lint and build pass; pages need a visual check in the browser

---

## Entry #10 — 2026-12-25 19:34 IST

**Prompt:**

> "Build a shopping cart feature. Users should be able to add products, remove products, increase/decrease quantities, and see the live total price. Start with a Cart page in frontend/src/pages/ and a navbar cart count. Persist the cart in MongoDB for logged-in users via backend routes in backend/. Test all cart actions and explain how the frontend state stays in sync with the database."

**Summary:** Backend: added `models/Cart.js` and `routes/cartRoutes.js` (GET cart, add item, set quantity, remove item; logged-in users only) and mounted them in `server.js`. Frontend: added `pages/Cart.jsx`, `pages/Cart.css`, `context/cartContext.js` and `context/CartProvider.jsx`; updated `services/api.js`, `App.jsx` (navbar cart count, toast, route), `App.css`, `main.jsx`, `ProductList.jsx`, `ProductDetails.jsx`, `Login.jsx` and `AuthForm.css`.

**Status:** Completed — 26 backend cart checks pass against MongoDB (add, remove, quantity changes, totals, invalid input, persistence across logins, separate carts per user); lint and build pass; Cart page needs a visual check in the browser

---

## Entry #11 — 2026-12-25 19:48 IST

**Prompt:**

> "Create a simple Checkout page in frontend/src/pages/ with inputs for name, phone number, and delivery address, plus an order summary, total amount, and a 'Place Order' button (no real payment gateway). Create an Order model and a POST /api/orders endpoint in backend/ to save orders in MongoDB and clear the user's cart. After placing an order, show an order confirmation message with the order ID."

**Summary:** Backend: added `models/Order.js`, `routes/orderRoutes.js` (POST `/api/orders`) and `utils/cart.js` (cart helpers moved out of `routes/cartRoutes.js`); mounted the route in `server.js`. Frontend: added `pages/Checkout.jsx` and `pages/Checkout.css`; updated `services/api.js`, `context/CartProvider.jsx`, `context/cartContext.js`, `pages/Cart.jsx` / `Cart.css` (checkout button) and `App.jsx` (route).

**Status:** Completed — 11 order checks pass against MongoDB (order saved with correct total, cart cleared, invalid details and empty cart rejected); cart tests still pass; lint and build pass; Checkout page needs a visual check in the browser

---

## Entry #12 — 2026-12-26 20:28 IST

**Prompt:**

> Prepare my C:\Amazonclone project for deployment with the frontend on Vercel, the backend on Render, and the database on MongoDB Atlas.
>
> Check backend/routes/authRoutes.js and backend/server.js: update cookie options so httpOnly JWT cookies work across different domains in production (sameSite: 'none' and secure: true when NODE_ENV === 'production', keeping sameSite: 'lax' and secure: false locally). Also set app.set('trust proxy', 1) if needed for Render.
>
> Verify CORS uses process.env.CLIENT_URL cleanly with credentials: true and handles trailing slashes safely.
>
> Check frontend/ for any hardcoded localhost:5000 URLs outside the fallback in services/api.js, and add a frontend/vercel.json rewrite rule so refreshing routes like /products/3, /cart, or /checkout on Vercel never gives a 404.
>
> Confirm npm run build inside frontend/ passes cleanly and no secrets are exposed. Tell me the exact environment variables I will need to set on Render and Vercel.

**Summary:** Backend: `routes/authRoutes.js` cookie is now `SameSite=None; Secure` in production and `Lax` locally; `server.js` sets `trust proxy` in production, cleans `CLIENT_URL` (spaces, trailing slashes, comma-separated list) and rejects data-changing requests from other origins; `package.json` gained a Node `engines` field; `.env.example` updated. Frontend: added `vercel.json` (SPA rewrite); `services/api.js` strips a trailing slash from `VITE_API_URL`; `.env.example` updated.

**Status:** Completed — 15 checks pass in production mode and 15 in local mode on trial servers; frontend lint and build pass; no secrets in the build or in tracked files. Not yet tested on real Vercel/Render domains
