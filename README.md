# AI CV Optimizer

A full-stack web app that compares a CV against a job description and returns a match score, the skills that are missing, concrete suggestions, and a rewritten CV as a downloadable PDF.

Built as the final project of an AI development course.

## How it works

1. The user uploads a CV (PDF) and pastes a job description.
2. The server sends the PDF and the job description to Google Gemini (`gemini-2.5-flash`) with a prompt that requires a strict JSON response.
3. The server parses the response, builds a new PDF from the improved CV text with `pdf-lib`, and returns the analysis to the client.
4. The client shows the analysis and offers the optimized CV for download. The file is deleted from the server once it has been downloaded.

## Tech stack

| Layer | Technology |
|---|---|
| Client | React 19 (Create React App) |
| Server | Node.js, Express 5 |
| AI | Google Gemini via `@google/genai` |
| Files | `multer` (in-memory upload), `pdf-lib` (PDF generation) |

The server is split into routes, controllers, services and middlewares.

## API

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/optimize-for-job` | Multipart form with `cv` (PDF file) and `jobDescription` (text). Returns the analysis and the name of the generated PDF. |
| `GET` | `/api/download/:filename` | Downloads the generated PDF. |

Example response from `/api/optimize-for-job`:

```json
{
  "message": "CV analyzed and optimized successfully",
  "analysis": {
    "keySkills": ["React", "Node.js"],
    "missingSkills": ["Docker"],
    "matchScore": 78,
    "suggestedChanges": "...",
    "specificRecommendations": "..."
  },
  "generatedFileName": "cv-optimized-1765712345678.pdf"
}
```

## Running locally

You need Node.js 18 or later and a [Gemini API key](https://aistudio.google.com/apikey).

```bash
# Server (http://localhost:3000)
cd server
npm install
cp .env.example .env    # then put your key in .env
npm start

# Client (http://localhost:3001), in a second terminal
cd client
npm install
npm start
```

## Known limitations

- The generated PDF uses the standard Helvetica font, so characters outside Latin-1 (for example Hebrew) are dropped from the rewritten CV.
- The client calls the server at `http://localhost:3000`, so the app is set up for local use only.
