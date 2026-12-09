# XMR Electronics LTD

Corporate landing page starter for XMR Electronics LTD, a Bangladesh-based electronics manufacturing company.

## Stack
- Frontend: Vite, React, TypeScript, custom CSS
- Backend: Node.js, Express, TypeScript, Mongoose
- Database: MongoDB Atlas in production; Docker MongoDB locally
- Package manager: pnpm
- Deployment: Render Blueprint (`render.yaml`)

## Project structure

```text
xmr-electronics/
├── frontend/                 # package name: nexusfrontend
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── styles/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── backend/                  # package name: nexusbackend
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── tsconfig.json
├── docker-compose.yml
└── render.yaml
```

## Requirements
- Node.js 20+
- pnpm (Corepack recommended)
- Docker Desktop for local MongoDB

## Local development

### 1. Start MongoDB

From the project root:

```bash
docker compose up -d
```

MongoDB is exposed at `localhost:27017`. Data persists in the `mongo_data` Docker volume.

### 2. Start the backend

```bash
cd backend
pnpm install
pnpm dev
```

Backend: `http://localhost:5000`  
Health check: `http://localhost:5000/api/health`

### 3. Start the frontend

In another terminal:

```bash
cd frontend
pnpm install
pnpm dev
```

Frontend: `http://localhost:5173`

The Vite development server proxies `/api` requests to the backend.

## Production deployment on Render

1. Push this project to a GitHub repository.
2. In Render, create a new **Blueprint** and select the repository.
3. Render reads `render.yaml` and creates:
   - `xmr-electronics-api` — Node web service
   - `xmr-electronics-web` — static site
4. Set `MONGODB_URI` on the backend service to your MongoDB Atlas connection string.
5. Set `CLIENT_URL` on the backend service to the deployed frontend URL if you want to restrict CORS to that origin. The default `*` is convenient for initial setup; replace it for production.
6. Set `VITE_API_URL` on the frontend service to the backend URL plus `/api`, for example `https://xmr-electronics-api.onrender.com/api`.
7. Redeploy the frontend after setting `VITE_API_URL`.

The blueprint generates a backend `MONGODB_URI` placeholder and a frontend `VITE_API_URL` placeholder. Replace both in the Render dashboard.

## Environment variables

### Backend (`backend/.env`)

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/xmr_electronics
CLIENT_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=/api
```

The `.env` files are intentionally ignored by Git. `.env.example` files are committed as templates.

## Contact form

The contact form posts to `POST /api/inquiries`. Valid submissions are stored in MongoDB. Add an email provider or CRM integration later if you want email notifications.

## Company information to complete

Some company-specific facts were not provided yet. Update `frontend/src/data/siteContent.ts` before publishing:
- Official registered address and contact details
- Founding year and company history
- Founders / leadership names and biographies
- Verified manufacturing facilities, certifications and capabilities
- Official social media links

Do not publish placeholder contact details or unverified claims as facts.
