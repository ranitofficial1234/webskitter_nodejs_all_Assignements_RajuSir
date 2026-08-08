# E-Commerce Backend API

Production level E-commerce backend built with Node.js, Express.js and MongoDB. Follows MVC architecture with class based controllers.

## Folder Structure

```
ecommerce-backend/
├── config/          -> db connection, cloudinary config
├── models/          -> mongoose schemas
├── controllers/      -> class based controllers (business logic)
├── middlewares/      -> auth, role check, multer upload
├── routes/           -> express routers
├── utils/             -> token generator, email sender
├── app.js            -> express app setup, all routes mounted here
├── server.js         -> entry point, connects db and starts server
```

## Setup

1. Install dependencies
```
npm install
```

2. Copy `.env.example` to `.env` and fill your own values
```
cp .env.example .env
```

3. Run in dev mode
```
npm run dev
```

4. Run in production
```
npm start
```

## Architecture notes

- Every controller is a class, and only `module.exports = new ClassName()` is used (no functional exports like `exports.foo`).
- Every controller method is `async` and has its own `try/catch` block. There is no centralized/global error handling middleware — each function sends its own response on success or failure.
- Soft delete pattern is used for Category, Brand, Product and User (`isDeleted: true` instead of actually removing the document). Admin can restore.
- Stock status (`in-stock` / `low-stock` / `out-of-stock`) is automatically recalculated whenever quantity changes (on product update and on order placement).
- Cart totals (tax, shipping, discount, total) are recalculated on every cart change using a small helper function inside `cartController.js`.

## Modules covered

- Auth (register, login, JWT + refresh token, forgot/reset password, change password, profile update with image upload)
- Category (CRUD + soft delete/restore + image upload)
- Brand (CRUD + soft delete/restore + logo upload)
- Product (CRUD, multiple image upload via Cloudinary, search, filter, sort, pagination, related products)
- Wishlist (add/remove/get/move to cart)
- Cart (add/remove/update qty, apply/remove coupon, clear cart)
- Coupon (CRUD + validate)
- Order (place, cancel, history, admin status update, stock management)
- Review & Rating (add/update/delete, auto average rating calculation)
- Payment (Razorpay create order + verify + webhook + refund, COD)
- Dashboard (admin stats: users, products, revenue, monthly sales, low stock, top selling, recent orders)

## Not included in this version (can be added later if needed)

- Redis caching (bonus item)
- Swagger/OpenAPI docs + Postman collection
- Jest + Supertest test suite
- Dockerfile + docker-compose
- GitHub Actions CI/CD pipeline
- Stripe integration (Razorpay is wired up, Stripe follows the same pattern)

## Example API calls

```
POST /api/auth/register
POST /api/auth/login
GET  /api/products?category=electronics&brand=apple&minPrice=50000&maxPrice=100000&sort=price-low-high&page=1&limit=10
POST /api/cart
POST /api/orders
PUT  /api/orders/:id/status   (admin only)
```
