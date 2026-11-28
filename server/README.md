# Groceries API (demo)

Tiny auth server for GroceriesApp. No dependencies, needs Node 18+.

```bash
cd server
npm start        # http://localhost:4000
```

Endpoints: `POST /api/auth/register`, `POST /api/auth/login`, `GET|PATCH /api/auth/me`,
`POST /api/auth/logout`, `POST /api/auth/forgot` (demo, sends nothing), `GET /api/health`.

Users are stored in `server/data.json` (passwords are scrypt-hashed). This is a learning/demo server:
for production use HTTPS, a real database and an email service.
