<!-- ═══════════════════════════════  KALLE · Developed by Syed Muhammad Tayyab  ═══════════════════════════════ -->

<div align="center">

<img src="docs/assets/header.svg" width="100%" alt="KALLE Virtual Store — Developed by Syed Muhammad Tayyab"/>

<a href="https://github.com/Syed-Muhammad-Tayyab/KALLE-MERN-Store">
  <img src="https://readme-typing-svg.demolab.com?font=Chakra+Petch&weight=600&size=22&duration=2600&pause=700&color=3DFF6E&center=true&vCenter=true&width=760&lines=A+techwear+showroom+after+hours;Drag+the+3D+rail.+Pull+a+jacket+off+the+hanger.;Real+bag+%C2%B7+real+checkout+%C2%B7+real+orders;MongoDB+%C2%B7+Express+%C2%B7+React+%C2%B7+Node;npm+install+%E2%86%92+npm+run+dev+%E2%86%92+done" alt="Typing SVG"/>
</a>

<br/>

![MongoDB](https://img.shields.io/badge/MongoDB-8-3dff6e?style=for-the-badge&logo=mongodb&logoColor=3dff6e&labelColor=16191c)
![Express](https://img.shields.io/badge/Express-4-3dff6e?style=for-the-badge&logo=express&logoColor=e9edf0&labelColor=16191c)
![React](https://img.shields.io/badge/React-18-3dff6e?style=for-the-badge&logo=react&logoColor=61dafb&labelColor=16191c)
![Node.js](https://img.shields.io/badge/Node-%E2%89%A518.18-3dff6e?style=for-the-badge&logo=node.js&logoColor=8cc84b&labelColor=16191c)
![Vite](https://img.shields.io/badge/Vite-5-3dff6e?style=for-the-badge&logo=vite&logoColor=ffd62e&labelColor=16191c)

![JWT](https://img.shields.io/badge/Auth-JWT%20%2B%20bcrypt-e9edf0?style=flat-square&logo=jsonwebtokens&logoColor=e9edf0&labelColor=16191c)
![Mongoose](https://img.shields.io/badge/ODM-Mongoose-e9edf0?style=flat-square&logo=mongoose&logoColor=e9edf0&labelColor=16191c)
![React Router](https://img.shields.io/badge/Router-React%20Router%206-e9edf0?style=flat-square&logo=reactrouter&logoColor=e9edf0&labelColor=16191c)
![License](https://img.shields.io/badge/License-MIT-e9edf0?style=flat-square&labelColor=16191c)
![CI](https://img.shields.io/github/actions/workflow/status/Syed-Muhammad-Tayyab/KALLE-MERN-Store/ci.yml?branch=main&style=flat-square&label=CI&labelColor=16191c&color=3dff6e)
![Stars](https://img.shields.io/github/stars/Syed-Muhammad-Tayyab/KALLE-MERN-Store?style=flat-square&labelColor=16191c&color=3dff6e)
![Last commit](https://img.shields.io/github/last-commit/Syed-Muhammad-Tayyab/KALLE-MERN-Store?style=flat-square&labelColor=16191c&color=3dff6e)

<h3>
  <a href="#-quick-start">Quick start</a> &nbsp;·&nbsp;
  <a href="#-screenshots">Screenshots</a> &nbsp;·&nbsp;
  <a href="#-features">Features</a> &nbsp;·&nbsp;
  <a href="#-architecture">Architecture</a> &nbsp;·&nbsp;
  <a href="#-api-reference">API</a> &nbsp;·&nbsp;
  <a href="#-developer">Developer</a>
</h3>

</div>

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

<div align="center">

### 🎞️ The rail in motion

<img src="docs/screenshots/00-rail-demo.gif" width="92%" alt="Dragging the 3D clothing rail and taking a jacket off it"/>

<sub>Drag · scroll · ← → keys · click a piece to take it off the rail</sub>

</div>

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

<details>
<summary><b>📑 Table of contents</b></summary>

- [About](#-about)
- [Quick start](#-quick-start)
- [Screenshots](#-screenshots)
- [Features](#-features)
- [Tech stack](#-tech-stack)
- [Architecture](#-architecture)
- [How it works](#-how-it-works)
- [Project structure](#-project-structure)
- [Design system](#-design-system)
- [Configuration](#-configuration)
- [Scripts](#-scripts)
- [API reference](#-api-reference)
- [Deployment](#-deployment)
- [Roadmap](#-roadmap)
- [FAQ](#-faq)
- [Contributing](#-contributing)
- [License & credits](#-license--credits)
- [Developer](#-developer)

</details>

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 🧥 About

**KALLE** is a techwear store set in a showroom after hours: graphite walls, steel grey rails, and a single volt-green accent. It started as a single static HTML template and has been rebuilt as a **complete MERN application**:

- The **3D clothing rail** is kept intact and ported to React. Products hang on a curved rail you drag along, and picking one pulls it off the hanger into a spec panel.
- Every product, colourway, size, stock level, order and customer lives in **MongoDB**, behind an **Express** REST API.
- A full **admin panel** runs the store: products, orders, customers and newsletter subscribers.
- **Zero-setup database.** If you don't have MongoDB, `npm run dev` starts a built-in one for you.

> [!TIP]
> Two commands, nothing else to install: **`npm install`** then **`npm run dev`**.

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## ⚡ Quick start

```bash
git clone https://github.com/Syed-Muhammad-Tayyab/KALLE-MERN-Store.git
cd KALLE-MERN-Store
npm install
npm run dev
```

| Service | URL | Notes |
|:--|:--|:--|
| 🛍️ **Store** | http://localhost:5173 | Opens in your browser automatically |
| 🔌 **API** | http://localhost:5000/api/health | Express, auto-restarts on change |
| 🗄️ **Database** | `mongodb://127.0.0.1:27017/kalle_store` | Your MongoDB, or the built-in one |

**Default admin**

```
Email     admin@kalle.store
Password  Admin@12345
```

> [!NOTE]
> On the very first run without a local MongoDB, the built-in database is downloaded once (watch the `[db]` lines in the terminal). After that it starts in seconds, and your data is kept in `server/.mongo-data`.

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 📸 Screenshots

<div align="center">

### Storefront

<img src="docs/screenshots/01-rail.png" width="92%" alt="3D clothing rail"/>
<sub><b>The rail.</b> Curved 3D perspective, crop-mark hover brackets, live caption.</sub>

<br/><br/>

<table>
<tr>
<td width="50%"><img src="docs/screenshots/02-detail.png" alt="Product detail"/><br/><sub><b>Off the rail.</b> FLIP animation into the spec panel.</sub></td>
<td width="50%"><img src="docs/screenshots/03-colourway.png" alt="Colourway switch"/><br/><sub><b>Colourways.</b> Each swatch re-tints the render.</sub></td>
</tr>
<tr>
<td><img src="docs/screenshots/04-store-all.png" alt="All products"/><br/><sub><b>Store.</b> All 18 pieces on one rail.</sub></td>
<td><img src="docs/screenshots/05-caps.png" alt="Caps category"/><br/><sub><b>Caps.</b> Category dock, loaded from MongoDB.</sub></td>
</tr>
<tr>
<td><img src="docs/screenshots/06-bags.png" alt="Bags category"/><br/><sub><b>Bags.</b></sub></td>
<td><img src="docs/screenshots/07-shoes.png" alt="Shoes category"/><br/><sub><b>Shoes.</b></sub></td>
</tr>
<tr>
<td><img src="docs/screenshots/06b-bag-detail.png" alt="Bag detail"/><br/><sub><b>One-size gear.</b> Sizes adapt per product (OS, 24L, 40–45).</sub></td>
<td><img src="docs/screenshots/08-search.png" alt="Search overlay"/><br/><sub><b>Search</b> (press <code>/</code>). Name, SKU, category and colour.</sub></td>
</tr>
</table>

### Bag → checkout → order

<table>
<tr>
<td width="50%"><img src="docs/screenshots/09-bag.png" alt="Bag drawer"/><br/><sub><b>Bag drawer.</b> Quantities and a free-shipping progress bar.</sub></td>
<td width="50%"><img src="docs/screenshots/10-checkout.png" alt="Checkout"/><br/><sub><b>Checkout.</b> Guest or member, COD or bank transfer.</sub></td>
</tr>
<tr>
<td><img src="docs/screenshots/11-order.png" alt="Order confirmation"/><br/><sub><b>Order confirmed.</b> Status timeline and tracking number.</sub></td>
<td><img src="docs/screenshots/18-account.png" alt="Account page"/><br/><sub><b>Account.</b> Order history, address, password.</sub></td>
</tr>
</table>

### Admin panel

<img src="docs/screenshots/13-dashboard.png" width="92%" alt="Admin dashboard"/>
<sub><b>Dashboard.</b> Revenue, 14-day chart, low stock, sales by category, recent orders.</sub>

<br/><br/>

<table>
<tr>
<td width="50%"><img src="docs/screenshots/14-admin-products.png" alt="Admin products"/><br/><sub><b>Products.</b> Live/hidden toggle, stock, sold.</sub></td>
<td width="50%"><img src="docs/screenshots/15-product-editor.png" alt="Product editor"/><br/><sub><b>Editor.</b> Upload, colourways with live filter preview.</sub></td>
</tr>
<tr>
<td><img src="docs/screenshots/16-admin-orders.png" alt="Admin orders"/><br/><sub><b>Orders.</b> Status workflow; cancelling restocks.</sub></td>
<td><img src="docs/screenshots/17-admin-customers.png" alt="Admin customers"/><br/><sub><b>Customers.</b> Roles, order count, spend.</sub></td>
</tr>
</table>

### Mobile

<table>
<tr>
<td align="center"><img src="docs/screenshots/19-mobile-rail.png" width="250" alt="Mobile rail"/></td>
<td align="center"><img src="docs/screenshots/20-mobile-detail.png" width="250" alt="Mobile detail"/></td>
<td align="center"><img src="docs/screenshots/21-mobile-shoes.png" width="250" alt="Mobile shoes"/></td>
</tr>
</table>

<details>
<summary>🔐 Sign-in screen</summary>
<br/>
<img src="docs/screenshots/12-login.png" width="80%" alt="Sign in"/>
</details>

</div>

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## ✨ Features

<table>
<tr><th>🛍️ Storefront</th><th>🧾 Commerce</th><th>🛠️ Admin</th></tr>
<tr valign="top">
<td>

- 3D curved clothing rail
- Drag, wheel, ← → keys, momentum and snapping
- FLIP "take it off the rail" animation
- Colourways re-tint each render
- Sold-out sizes crossed out
- Low-stock warnings
- Category dock: Store / Clothing / Caps / Bags / Shoes
- Search overlay with the `/` shortcut
- "Notify me" on empty categories

</td>
<td>

- Bag kept in localStorage
- Free-shipping progress bar
- Guest or member checkout
- Cash on delivery or bank transfer
- Prices and stock re-checked on the server
- Atomic stock reservation with rollback
- Order number, timeline and tracking
- Accounts: profile, address, history
- Change password

</td>
<td>

- Live KPI dashboard
- 14-day revenue chart
- Low-stock and category reports
- Product CRUD and image upload
- Live/hidden toggle
- Order status workflow
- Cancelling restocks automatically
- Promote / demote admins
- Subscribers with CSV export

</td>
</tr>
</table>

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 🧰 Tech stack

| Layer | Technology | Why |
|:--|:--|:--|
| **Database** | MongoDB 7 · Mongoose 8 | Flexible product documents (colourways, sizes, features) |
| **Dev database** | mongodb-memory-server | Built-in MongoDB when none is installed, persisted to disk |
| **API** | Node.js · Express 4 | REST routes, middleware, static uploads |
| **Auth** | JWT · bcryptjs | Stateless sessions, hashed passwords |
| **Security** | Helmet · express-rate-limit · CORS | Headers, brute-force protection |
| **Uploads** | Multer | Product images (jpg, png, webp, svg, up to 4 MB) |
| **Client** | React 18 · React Router 6 | SPA with protected routes |
| **Build** | Vite 5 | Instant HMR, API proxy |
| **Fonts** | Fontsource (Michroma, Chakra Petch) | Self-hosted, work offline |
| **Tooling** | npm workspaces · concurrently · nodemon | One install, one command |

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 🏗 Architecture

```mermaid
flowchart LR
    subgraph Browser["🖥️ Browser · React + Vite :5173"]
        R[3D Rail<br/>Store.jsx] --- B[Bag drawer<br/>CartContext]
        B --- C[Checkout]
        A[Admin panel] --- AU[AuthContext<br/>JWT]
    end
    subgraph API["🔌 Express API :5000"]
        RT[Routes<br/>auth · products · orders · admin · newsletter]
        MW[Middleware<br/>helmet · rate-limit · requireAuth · requireAdmin]
        UP[/uploads static/]
    end
    subgraph DB["🗄️ MongoDB :27017"]
        P[(products)]
        O[(orders)]
        U[(users)]
        S[(subscribers)]
    end
    Browser -- "/api via Vite proxy" --> MW --> RT
    Browser -- "/uploads" --> UP
    RT --> P & O & U & S
    DR[[db-runner.js<br/>local MongoDB or built-in]] -. starts .-> DB
```

### Placing an order

```mermaid
sequenceDiagram
    autonumber
    actor C as Customer
    participant UI as React (Checkout)
    participant API as Express /api/orders
    participant DB as MongoDB
    C->>UI: Place order
    UI->>API: POST items {productId, colourIndex, size, qty} + shipping
    API->>DB: Load active products
    API->>API: Validate sizes, recompute prices, check stock
    loop each product
        API->>DB: updateOne({stock ≥ qty}, $inc stock −qty, sold +qty)
        alt stock changed meanwhile
            API->>DB: roll back earlier lines
            API-->>UI: 409 try again
        end
    end
    API->>DB: Order.create (KL-number, totals, history)
    API-->>UI: 201 order
    UI->>C: Thank-you page + tracking timeline
```

### Data model

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : "snapshot of"
    PRODUCT ||--|{ COLOURWAY : has
    USER {
        string name
        string email UK
        string password "bcrypt"
        string role "customer | admin"
        object address
    }
    PRODUCT {
        string sku UK
        string name
        string category "clothing | caps | bags | shoes"
        number price
        string image
        string[] sizes
        string[] soldOutSizes
        number stock
        number sold
        bool active
    }
    COLOURWAY {
        string name
        string hex
        string filter "CSS filter on render"
    }
    ORDER {
        string orderNumber UK
        string email
        object shipping
        string paymentMethod "cod | bank"
        number subtotal
        number shippingFee
        number total
        string status
    }
    ORDER_ITEM {
        string name
        string color
        string size
        number qty
        number price
    }
    SUBSCRIBER {
        string email UK
        string interest
    }
```

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 🔍 How it works

<details>
<summary><b>🎢 The 3D rail</b></summary>
<br/>

Each product is an absolutely positioned card inside a `preserve-3d` rig. A single `requestAnimationFrame` loop places every card:

```js
const x = i * SP - off;                 // distance from centre
const n = x / (innerWidth * 0.5);       // normalised −1…1
const z = -(Math.abs(n) ** 1.6) * 420;  // push sides back → curve
el.style.transform = `translate3d(${x}px,0,${z}px) rotateY(${-n * 24}deg)`;
```

Dragging sets `off` directly. Releasing hands over to velocity with friction (`vel *= 0.92`), then the rail snaps to the nearest piece. The loop writes styles straight to the DOM through refs, so React never re-renders 60 times a second.

</details>

<details>
<summary><b>🪄 "Take it off the rail" (FLIP)</b></summary>
<br/>

When you click a piece, a temporary *flyer* is placed exactly over the detail slot, then animated **from** the rail card's on-screen rectangle **to** its own position with the Web Animations API. Closing the detail runs the same animation in reverse, back onto the hanger.

</details>

<details>
<summary><b>🎨 Colourways without extra photos</b></summary>
<br/>

Each colourway stores a CSS `filter` (for example `hue-rotate(-75deg) saturate(1.3)` turns *Volt* into *Signal orange*). The same render is re-tinted on the rail, in the detail view, in the bag and in orders. Admins can preview each filter live in the product editor.

</details>

<details>
<summary><b>🗄️ Zero-setup database</b></summary>
<br/>

`npm run dev` runs `server/src/db-runner.js` next to the API:

1. If something already answers on the `MONGO_URI` host and port, that MongoDB is used.
2. If not, it starts **mongodb-memory-server** on the same address, using `server/.mongo-data` as the data folder, so data survives restarts.
3. The API connects with retries, then seeds the 18 products and the admin account on first start.

The database runs in its own process, so nodemon's API restarts never touch it.

</details>

<details>
<summary><b>🔐 Trust nothing from the browser</b></summary>
<br/>

The bag sends only `productId`, `colourIndex`, `size` and `qty`. The server reloads each product, rejects sizes that are sold out or don't exist, uses the database price, checks stock, and reserves it with conditional `$inc` updates. If any line fails, earlier lines are rolled back.

</details>

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 🗂 Project structure

```
📦 KALLE-MERN-Store
├── 📄 package.json              # npm workspaces · dev / build / start / seed
├── 📁 scripts
│   └── ⚙️ setup-env.js          # creates server/.env with a random JWT secret
├── 📁 server                    # ── Express + MongoDB API
│   ├── 📄 .env.example
│   ├── 📁 uploads/products      # 🖼️ product renders + admin uploads
│   └── 📁 src
│       ├── 🚀 index.js           # app, security, routes, static client
│       ├── 🗄️ db-runner.js       # your MongoDB or the built-in one
│       ├── 📁 config            # db.js: connect with retries
│       ├── 📁 models            # Product · User · Order · Subscriber
│       ├── 📁 routes            # auth · products · orders · admin · newsletter
│       ├── 📁 middleware        # auth guards · error handling
│       └── 📁 seed              # catalogue data · admin bootstrap · reset script
├── 📁 client                    # ── React + Vite
│   ├── 📄 vite.config.js        # /api + /uploads proxy
│   └── 📁 src
│       ├── 📁 pages             # Store (3D rail) · Checkout · OrderPage · Login · Register · Account
│       │   └── 📁 admin         # Dashboard · Products · Orders · Users · Subscribers
│       ├── 📁 components        # Header · SearchOverlay · BagDrawer · SiteFoot · ui
│       ├── 📁 context           # Auth · Cart · Toast
│       └── 🎨 styles/global.css  # KALLE design system
├── 📁 docs
│   ├── 📁 assets                # header · footer · divider SVGs
│   └── 📁 screenshots           # README gallery
└── 📁 .github                   # CI · issue / PR templates · Dependabot
```

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 🎨 Design system

| Swatch | Token | Hex | Use |
|:--:|:--|:--|:--|
| ![](https://placehold.co/28x28/16191c/16191c.png) | `--bg` | `#16191c` | Graphite room |
| ![](https://placehold.co/28x28/e9edf0/e9edf0.png) | `--ink` | `#e9edf0` | Primary text |
| ![](https://placehold.co/28x28/8c949c/8c949c.png) | `--dim` | `#8c949c` | Labels, secondary text |
| ![](https://placehold.co/28x28/3dff6e/3dff6e.png) | `--volt` | `#3dff6e` | The single accent: CTAs, brackets, logo |
| ![](https://placehold.co/28x28/ffb020/ffb020.png) | `--warn` | `#ffb020` | Low stock, pending |
| ![](https://placehold.co/28x28/ff5d5d/ff5d5d.png) | `--danger` | `#ff5d5d` | Errors, cancelled |

**Type:** *Michroma* for the wordmark and headings, *Chakra Petch* for everything else.
**Motifs:** crop-mark corners, a 120 px grid fading into a spotlight, uppercase labels with wide tracking.

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## ⚙️ Configuration

`server/.env` is created by `npm install` from [`server/.env.example`](server/.env.example):

| Variable | Default | Description |
|:--|:--|:--|
| `PORT` | `5000` | API port |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/kalle_store` | Local, Docker or Atlas (`mongodb+srv://…`) |
| `JWT_SECRET` | *random on install* | Signs session tokens |
| `JWT_EXPIRES` | `7d` | Session length |
| `ADMIN_NAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Store Admin / admin@kalle.store / Admin@12345 | First admin, created on first start |
| `CLIENT_URL` | `http://localhost:5173` | Allowed CORS origin(s), comma-separated |

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 📜 Scripts

| Command | What it does |
|:--|:--|
| `npm install` | Installs server + client (workspaces) and creates `server/.env` |
| `npm run dev` | Starts **db + api + web** together |
| `npm run seed` | Resets the catalogue to the original 18 products (while `dev` is running) |
| `npm run build` | Builds the React app into `client/dist` |
| `npm start` | Production: the API serves the built app on `:5000` |

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 🔌 API reference

<details>
<summary><b>Show all endpoints</b></summary>
<br/>

| Method | Endpoint | Access | Description |
|:--|:--|:--|:--|
| `GET` | `/api/health` | public | Status + database state |
| `POST` | `/api/auth/register` | public | Create account → token |
| `POST` | `/api/auth/login` | public | Sign in → token |
| `GET` | `/api/auth/me` | user | Current profile |
| `PUT` | `/api/auth/me` | user | Update name, phone, address |
| `PUT` | `/api/auth/password` | user | Change password |
| `GET` | `/api/products?category=&q=&sort=` | public | List (admins: `all=1` includes hidden) |
| `GET` | `/api/products/:idOrSku` | public | One product |
| `POST` | `/api/products` | admin | Create |
| `PUT` | `/api/products/:id` | admin | Update |
| `DELETE` | `/api/products/:id` | admin | Delete |
| `POST` | `/api/products/upload` | admin | Upload image (`multipart/form-data`, field `image`) |
| `POST` | `/api/orders` | public | Place order (guest or signed in) |
| `GET` | `/api/orders/mine` | user | My orders |
| `GET` | `/api/orders/track?number=&email=` | public | Track an order |
| `GET` | `/api/orders?status=&q=` | admin | All orders |
| `PATCH` | `/api/orders/:id/status` | admin | Change status (cancel restocks) |
| `GET` | `/api/admin/stats` | admin | Dashboard numbers |
| `GET` | `/api/admin/users` | admin | Customers with order totals |
| `PATCH` | `/api/admin/users/:id/role` | admin | Promote / demote |
| `DELETE` | `/api/admin/users/:id` | admin | Delete user |
| `GET` / `DELETE` | `/api/admin/subscribers[/:id]` | admin | Newsletter list |
| `POST` | `/api/newsletter` | public | Subscribe to a drop |

**Example**

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@kalle.store","password":"Admin@12345"}'
```

</details>

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 🚀 Deployment

```bash
npm run build      # React → client/dist
npm start          # API serves the app + /api on one port
```

1. Create a free **MongoDB Atlas** cluster and put its URI in `MONGO_URI`.
2. Set a strong `JWT_SECRET`, change `ADMIN_PASSWORD`, and set `CLIENT_URL` to your domain.
3. Deploy the repo to any Node host (Render, Railway, a VPS) with the build command `npm install && npm run build` and the start command `npm run start -w server`.
4. Keep `server/uploads` on persistent storage, or move uploads to a cloud bucket.

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 🗺 Roadmap

- [x] 3D rail ported to React
- [x] Products, colourways, sizes and stock in MongoDB
- [x] Guest and member checkout with server-side validation
- [x] Admin dashboard, products, orders, customers, subscribers
- [x] Zero-setup built-in database
- [ ] Online card payments (Stripe / local gateway)
- [ ] Order confirmation emails
- [ ] Wishlist and product reviews
- [ ] Multiple images per product, and a 360° view
- [ ] Discount codes

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## ❓ FAQ

<details>
<summary><b>Do I need to install MongoDB?</b></summary>
<br/>No. If nothing is running on <code>127.0.0.1:27017</code>, <code>npm run dev</code> starts a built-in MongoDB. If you already have MongoDB (or Atlas), it uses that instead.
</details>

<details>
<summary><b>The store says "Warming up the database…"</b></summary>
<br/>The first run downloads the built-in MongoDB once. Watch the <code>[db]</code> lines in the terminal; the store loads by itself when it's ready.
</details>

<details>
<summary><b>How do I reset the products?</b></summary>
<br/>With <code>npm run dev</code> running, open a second terminal and run <code>npm run seed</code>. To wipe everything, stop the app and delete <code>server/.mongo-data</code>.
</details>

<details>
<summary><b>How do I add my own product photos?</b></summary>
<br/>Go to Admin → Products → <b>New product</b> and upload an image. Square renders on a dark background look best on the rail. Add colourways by giving each one a CSS filter, and the editor previews them live.
</details>

<details>
<summary><b>Port 5000 is busy (for example AirPlay on macOS)</b></summary>
<br/>Set <code>PORT=5050</code> in <code>server/.env</code> and start the client with <code>VITE_API_URL=http://localhost:5050</code>.
</details>

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 🤝 Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md), then open a pull request. To report a vulnerability privately, see [SECURITY.md](SECURITY.md).

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 📄 License & credits

Released under the [MIT License](LICENSE) © 2026 **Syed Muhammad Tayyab**.

- **KALLE** is a concept brand. Product renders were generated for this concept.
- Fonts: [Michroma](https://fonts.google.com/specimen/Michroma) and [Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch) (SIL Open Font License), via Fontsource.
- README widgets: custom KALLE header/footer SVGs, [readme-typing-svg](https://github.com/DenverCoder1/readme-typing-svg), [shields.io](https://shields.io).

<p align="center"><img src="docs/assets/divider.svg" width="100%" alt=""/></p>

## 👨‍💻 Developer

<div align="center">

<img src="https://github.com/Syed-Muhammad-Tayyab.png" width="110" style="border-radius:50%" alt="Syed Muhammad Tayyab"/>

### Syed Muhammad Tayyab

**BSCS · Information Security · Full-stack & MERN developer**

<a href="https://github.com/Syed-Muhammad-Tayyab"><img src="https://img.shields.io/badge/GitHub-Syed--Muhammad--Tayyab-3dff6e?style=for-the-badge&logo=github&logoColor=e9edf0&labelColor=16191c" alt="GitHub"/></a>

<sub>If KALLE inspired you, leave a ⭐ — it helps a lot.</sub>

</div>

<img src="docs/assets/footer.svg" width="100%" alt="KALLE footer — Developed by Syed Muhammad Tayyab"/>
