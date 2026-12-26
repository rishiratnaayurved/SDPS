# Shree Shyam Medical Agency

React, Vite, and React Router frontend foundation for a public medical store website and management preview.

## Frontend

```sh
npm install
npm run dev
```

Build and lint with `npm run build` and `npm run lint`.

The SSMA business name, short name, tagline, logo path, and brand colors are configured in `src/config/site.js`. The original logo is served from `public/assets/ssma-logo.png`.

Store address, phone, email, licence details, catalogue data, account access, orders, and payments are not configured or connected. Search, medicine enquiries, prescription upload, and all management pages remain previews.

The server currently provides a health endpoint. Its Prisma schema is an initial medical-store proposal only; no database connection or migrations have been created.

Management routes display that authentication and backend integration are pending. The existing backend has not been connected to this frontend.