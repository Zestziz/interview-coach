# Interview Prep AI

A full-stack interview preparation app. Add a job description and a resume PDF or a short intro to get tailored interview questions, skill gaps, and a preparation plan. You can also generate a role-focused resume PDF.

## Stack

- Frontend: React 19, Vite, React Router, BoardUI, Tailwind CSS
- Backend: Node.js, Express, MongoDB with Mongoose
- GenAI: Google Gemini through `@google/genai`
- Resume handling: `pdf-parse` and Puppeteer

## Requirements

- Node.js 20.19+ (or 22.12+)
- npm
- A running MongoDB instance, local or MongoDB Atlas
- A Google GenAI API key for AI reports and resume generation

## Setup

### 1. Configure the backend

Open a terminal in `Backend` and install dependencies:

```powershell
cd Backend
npm ci
Copy-Item .env.example .env
```

Edit `Backend/.env` and set:

```env
MONGO_URI=mongodb://127.0.0.1:27017/interview-ai
JWT_SECRET=replace-with-a-long-random-secret
GOOGLE_GENAI_API_KEY=your-google-genai-api-key
```

For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string. Keep `.env` private; it is excluded from Git.

### 2. Configure the frontend

Open a second terminal in `Frontend`:

```powershell
cd Frontend
npm ci
```

The frontend currently calls the backend at `http://localhost:3000`. The backend CORS configuration allows the Vite origin `http://localhost:5173`.

### 3. Run the app

Start MongoDB, then run the backend and frontend in separate terminals:

```powershell
# Terminal 1, from Backend
npm run dev
```

```powershell
# Terminal 2, from Frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API runs on port `3000`.

## Notes

- Resume upload currently accepts PDF files up to 3 MB.
- The first install may download Puppeteer's browser, which is used for PDF generation.
- Gemini API access is needed for generating interview reports and resume PDFs.
