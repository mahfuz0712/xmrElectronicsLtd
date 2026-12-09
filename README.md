# XMR Electronics LTD

Corporate landing page for XMR Electronics LTD, a Bangladesh-based electronics manufacturing company.

## Stack

- Frontend: Vite, React, TypeScript, custom CSS
- Frontend API client: [nexus-frontend](https://github.com/mahfuz0712/nexusFrontend)
- Backend: Node.js, Express 5, TypeScript, Mongoose 9
- Backend utilities: [nexus-backend](https://github.com/mahfuz0712/nexusBackend)
- Database: MongoDB Atlas in production; Docker MongoDB locally
- Package manager: pnpm
- Deployment: Render Blueprint (`render.yaml`)

## Project structure

```text
xmr-electronics/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── lib/
│   │   ├── styles/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── vite.config.ts
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── tsconfig.json
├── docker-compose.yml
└── render.yaml
```

## Runtime requirements

- Node.js 26 or newer (required by `nexus-backend`)
- pnpm 12+
- Docker Desktop for local MongoDB

## Local development

### 1. Start MongoDB

From the repository root:

```bash
docker compose up -d
```

MongoDB is exposed at `127.0.0.1:27017`; data persists in the `mongo_data` Docker volume.

### 2. Start the backend

```bash
cd backend
cp .env.example .env
pnpm install
pnpm dev
```

Backend: `http://localhost:5000`  
Health check: `http://localhost:5000/api/health`

### 3. Start the frontend

In another terminal:

```bash
cd frontend
cp .env.example .env
pnpm install
pnpm dev
```

Frontend: `http://localhost:5173`

Vite proxies `/api` requests to the local backend. The contact form stores validated inquiries in MongoDB.

## Nexus library integration

### Frontend

The frontend installs `nexus-frontend` and creates its Axios instance with `createNexusClient()`. The client understands the success/error response contract provided by Nexus Backend and exposes errors through `isNexusError()`.

### Backend

The backend installs `nexus-backend` and uses:

- `successResponse()` for successful API responses;
- `NexusError` for expected HTTP errors;
- `errorMiddleware` for the final 404 and global error handlers; and
- `connectMongoDB()` for MongoDB Atlas in production.

The Nexus Atlas helper builds its own SRV URI from five config values. It does not accept a generic `MONGODB_URI`. Therefore local Docker development uses Mongoose directly with `MONGODB_URI`, while production uses the Nexus helper.

## Production deployment on Render

1. Create a new Render Blueprint and select this repository.
2. Render creates the API web service and frontend static site.
3. Set these API service environment variables from your MongoDB Atlas database:
   - `DB_SUBDOMAIN`
   - `DB_USERNAME`
   - `DB_PASSWORD`
   - `DB_CLUSTER`
   - `DB_NAME` (defaults to `xmr_electronics`)
   - `CLIENT_URL` (the deployed frontend origin)
4. The frontend API base URL is configured in `render.yaml` as `https://xmr-electronics-api.onrender.com/api`. Update it if the API service name or public URL changes.
5. Deploy the Blueprint.

Do not use a full Atlas connection URI for the Nexus helper's five individual settings. Keep all credentials in Render's environment settings, never in Git.

## Environment variables

### Backend (`backend/.env`)

For local development, use `MONGODB_URI=mongodb://127.0.0.1:27017/xmr_electronics`.

For production, set the five `DB_*` Atlas values listed above. Production startup uses the Atlas helper; local startup uses the Docker URI.

### Frontend (`frontend/.env`)

```env
VITE_API_URL=/api
```

Environment files are ignored by Git. Only the `.env.example` templates are committed.

## Company information to complete before launch

Update `frontend/src/data/siteContent.ts` with verified company information:

- Official registered address and contact details
- Founding year and company history
- Founders / leadership names and biographies
- Verified manufacturing facilities, certifications and capabilities
- Official social media links

The current content intentionally avoids inventing company-specific facts. Replace the sample email address before publication.
