# CodeCollab IDE - Backend

Express + Firebase Admin backend for the CodeCollab IDE project.

## Setup

1. **Install dependencies**
   ```
   cd server
   npm install
   ```

2. **Get your Firebase Admin credentials**
   - Go to Firebase Console → Project Settings → Service Accounts
   - Click "Generate New Private Key" → downloads a JSON file
   - From that JSON, copy `project_id`, `client_email`, and `private_key`

3. **Create your `.env` file**
   ```
   cp .env.example .env
   ```
   Then fill in the three Firebase values from step 2. Keep the `\n` characters
   in the private key exactly as they appear in the JSON — don't manually add
   real line breaks.

4. **Run locally**
   ```
   npm run dev
   ```
   Server starts on `http://localhost:5000`. Test it's alive:
   ```
   curl http://localhost:5000/api/health
   ```

## How the frontend should call this API

Every route except `/api/health` requires a Firebase ID token in the header:

```js
const token = await firebase.auth().currentUser.getIdToken();

fetch('http://localhost:5000/api/projects', {
  headers: { Authorization: `Bearer ${token}` }
});
```

Call `POST /api/auth/sync` once right after login/register to create the
matching Firestore user profile.

## Route summary

| Method | Route                              | Purpose                              |
|--------|-------------------------------------|---------------------------------------|
| POST   | /api/auth/sync                     | Create/fetch user profile after login |
| GET    | /api/auth/me                       | Get current user profile              |
| POST   | /api/projects                      | Create project                        |
| GET    | /api/projects                      | List my projects (Dashboard)          |
| GET    | /api/projects/:projectId           | Get one project                       |
| PUT    | /api/projects/:projectId           | Update project                        |
| DELETE | /api/projects/:projectId           | Delete project                        |
| POST   | /api/files                         | Create a file                         |
| GET    | /api/files/project/:projectId      | List files in a project (explorer)    |
| GET    | /api/files/:fileId                 | Get one file's content                |
| PUT    | /api/files/:fileId                 | Save file (Save-and-Sync)             |
| DELETE | /api/files/:fileId                 | Delete file                           |
| GET    | /api/collab/:projectId             | Get active session/users              |
| POST   | /api/collab/:projectId/join        | Join collab session                   |
| POST   | /api/collab/:projectId/leave       | Leave collab session                  |

## Deployment (Render, matching your zero-cost stack)

1. Push this `server/` folder to your repo (or a separate backend repo)
2. On Render: New → Web Service → connect repo
3. Build command: `npm install`
4. Start command: `npm start`
5. Add the three `FIREBASE_*` env vars plus `CLIENT_ORIGIN` (your deployed
   frontend URL) in Render's environment settings
6. Firestore itself needs no separate hosting — it's already part of your
   Firebase project.

## Notes on real-time collaboration

Live cursor/content sync between users happens **frontend-to-frontend**
through Firestore's `onSnapshot()` listeners — that part doesn't need this
backend at all. This backend's `/api/collab/*` routes only track *who is
currently in a project* (for showing "3 people online" in the IDE header),
matching the Real-time Collaboration sequence diagram in the SDS.
