# Rutika Bhambulkar — Portfolio + Ask Rutika AI

A focused personal portfolio website with one interactive feature: **Ask Rutika AI**. Project showcase cards and unrelated demo APIs have been removed for now.

## What's included

### Portfolio website
- Responsive React + TypeScript + Vite frontend
- Professional profile, career timeline, technical skills and contact links
- Ask Rutika AI chat interface embedded in the page

### Ask Rutika AI backend
- Java 21 + Spring Boot REST API
- `POST /api/assistant/chat` endpoint
- Uses the OpenAI Responses API when `OPENAI_API_KEY` is configured
- Uses a profile-grounded fallback response when no API key is configured
- API key is read only by the backend; it is never placed in frontend code
- `GET /api/health` health endpoint

## Run locally

### Requirements
- Node.js 20+
- JDK 21
- Maven 3.9+

### 1. Start the backend
From the repository root:

```bash
cd backend
mvn spring-boot:run
```

Backend: `http://localhost:8080`
Health: `http://localhost:8080/api/health`

### 2. Start the frontend
Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

### Optional: enable live AI answers
1. Create an OpenAI API key with API billing enabled.
2. Set `OPENAI_API_KEY` in your backend environment.
3. Optionally set `OPENAI_MODEL` (default: `gpt-4.1-mini`).
4. Restart the backend.

For local development, you can create a private `.env` from `.env.example` if your launch setup loads it. Never commit `.env`, expose the key in React, or paste it into GitHub. A ChatGPT subscription does not include OpenAI API credits.

Without an API key, the assistant still responds using a small profile-based fallback. Live model responses require a valid API key, API billing and network access.

## Docker Compose

From the repository root:

```bash
docker compose up --build
```

Frontend: `http://localhost:3000`
Backend: `http://localhost:8080`

Stop with `docker compose down`.

## Deploying

GitHub Pages can host the built static frontend, but it cannot run the Spring Boot API. To make Ask Rutika AI work publicly, deploy the frontend and backend separately:

- Build the frontend with `npm run build` and publish the generated `frontend/dist` directory to a static host.
- Deploy the Spring Boot backend to a Java/container host.
- Set `VITE_API_BASE_URL` to the public backend URL at frontend build time.
- Add the exact public frontend origin to `WebConfig.java` CORS allowed origins.
- Configure `OPENAI_API_KEY` as a backend environment secret, never in frontend variables or source code.

No public deployment or build verification has been performed in this package yet. Run the local steps above and verify the AI connection before presenting it as live.

## Profile accuracy

The website and assistant are intended to describe professional experience and skills only. Confirm dates, titles, metrics and contact details before publishing.
