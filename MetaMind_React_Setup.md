# MetaMind React setup

This update adds a React frontend built with Vite to your existing FastAPI project. It includes the home page, all eleven subject pages, the About page, account screens, and the streaming tutor.

The design uses a warm white background, dark text, muted green accents, simple topic lists, and a readable article layout. Search, category filters, a featured topic, the original introduction video, and the thinkers section are included. Thinkers appear as a text list.

## 1. Prepare your project

Make a working copy of your original extracted project folder and call it `MetaMind React`. This folder should contain `app`, `templates`, `static`, `requirements.txt`, and your original `.env`.

Extract `MetaMind_React_Update.zip`. Open the extracted `MetaMind_React_Update` folder and copy everything inside it into your `MetaMind React` project folder. Merge the `app` folder and replace matching files when Windows asks.

Your project root should now contain the following items.

| Item | Purpose |
| --- | --- |
| `app/` | FastAPI backend with React account endpoints |
| `frontend/` | React source code and a compiled build |
| `templates/` | Original topic text used by the existing RAG ingestion script |
| `static/1128.mp4` | Original introduction video |
| `.env` | Your existing TiDB, OpenAI, and session credentials |
| `requirements.txt` | Python dependencies |

The ZIP is an update package. Merge it into the original project so the existing templates, media, database code, and agent modules are available.

## 2. Check Python and Node.js

Install Python 3.12 and Node.js 22.12 or newer. Open a new PowerShell window after installation and check them.

```powershell
py -3.12 --version
node --version
npm.cmd --version
```

The commands below use `npm.cmd` and the Python executable directly, so PowerShell script activation is unnecessary.

## 3. Open the project folder

Open the `MetaMind React` folder in VS Code, then choose Terminal > New Terminal. The terminal must be at the folder containing `app` and `requirements.txt`.

If you are using PowerShell separately, change into your actual project location. Adjust this example to match your folder.

```powershell
cd "$env:USERPROFILE\Downloads\MetaMind React"
```

## 4. Install Python dependencies

```powershell
py -3.12 -m venv .react-venv
.\.react-venv\Scripts\python.exe -m pip install -r requirements.txt
```

## 5. Check your existing backend configuration

The `.env` file belongs in the project root alongside `requirements.txt`. Your original file supplies these settings.

```text
TIDB_HOST
TIDB_PORT
TIDB_USER
TIDB_PASSWORD
TIDB_DATABASE
SECRET_KEY
ALGORITHM
ACCESS_TOKEN_EXPIRE_MINUTES
OPENAI_API_KEY
```

The frontend sends requests to FastAPI. FastAPI reads the database and OpenAI credentials from this file. The default development connection is `http://127.0.0.1:8000`.

## 6. Install and build React

From the project root, run these commands.

```powershell
cd frontend
npm.cmd ci
npm.cmd run build
cd ..
```

`npm ci` installs the versions recorded in `package-lock.json`. The build creates `frontend/dist`, which FastAPI serves as the website.

## 7. Start the finished application

From the project root, run the backend.

```powershell
.\.react-venv\Scripts\python.exe -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Open `http://127.0.0.1:8000` in your browser. This address serves the React website, backend API, and original video together. Keep the terminal running while you use the website.

Open `/philosophy` directly and refresh the page to check that subject URLs work. Try topic filtering, search, login, and the tutor.

## 8. Edit the frontend with automatic refresh

Keep the backend terminal from step 7 running. Open a second terminal at the project root and run the following commands.

```powershell
cd frontend
npm.cmd run dev
```

Open `http://127.0.0.1:5173`. Vite updates this page when you save a React or CSS file and forwards `/api` and `/static` requests to FastAPI on port 8000.

Use the same browser address consistently while testing account sessions. `localhost` and `127.0.0.1` have separate cookie storage.

If you change the backend port, create `frontend/.env.local` with the matching server URL, then restart Vite.

```text
BACKEND_URL=http://127.0.0.1:8001
```

## 9. Know which files to edit

| File | What to change |
| --- | --- |
| `frontend/src/styles.css` | Colors, fonts, spacing, mobile layout |
| `frontend/src/pages/Home.jsx` | Homepage content, search, filters, featured topic |
| `frontend/src/pages/ReadingPage.jsx` | Shared article layout and table of contents |
| `frontend/src/content/*.jsx` | Each subject's readable content |
| `frontend/src/content/topics.json` | Subject titles, descriptions, categories, section links |
| `frontend/src/content/philosophers.json` | Thinker names and descriptions |
| `frontend/src/components/ChatWidget.jsx` | Tutor panel and message display |
| `frontend/src/lib/stream.js` | Streaming response parser |
| `frontend/src/pages/AuthPage.jsx` | Login and registration forms |
| `frontend/src/App.jsx` | Navigation, routes, and current account |
| `app/routers/auth_api.py` | JSON account endpoints |
| `app/main.py` | Backend integration and serving the React build |

The original `app/services/ingest.py` reads the topic text in `templates/`. When changing educational material, update its corresponding original template as well as the React content so future knowledge-base ingestion matches the site. The existing ingestion command rebuilds the knowledge table and calls the embeddings API. Run it only when you intend to refresh that data.

After editing the frontend, run `npm.cmd run build` inside `frontend`, then restart FastAPI to view the updated build at port 8000. Development changes appear immediately at port 5173.

## 10. Understand the integration

React sends JSON account requests to these endpoints.

| Endpoint | Purpose |
| --- | --- |
| `GET /api/auth/me` | Read the current signed-in account |
| `POST /api/auth/register` | Create an account |
| `POST /api/auth/login` | Sign in and set the HTTP-only session cookie |
| `POST /api/auth/logout` | Clear the session cookie |
| `POST /api/chat` | Send a question and receive streamed text |

The tutor retains its session ID during navigation in a browser tab. Visible messages remain during React navigation. A full page reload clears the displayed transcript. Backend conversation memory follows the original LangGraph setup and resets when the server process restarts.

The original password functions stored plain text. This update hashes new passwords with PBKDF2-SHA256 and migrates older plaintext or bcrypt passwords after a successful login. Both the JSON login endpoint and original form login use the updated helper. New registrations through React require at least eight characters.

Database passwords with special characters are URL-encoded when constructing the connection string. `certifi` is explicitly included because the original database module imports it.

## 11. Common problems

| Symptom | What to check |
| --- | --- |
| `npm` cannot be found | Install Node.js and reopen the terminal |
| PowerShell blocks `npm.ps1` | Use `npm.cmd` as shown above |
| `No module named app` | Run the backend from the root containing `app` |
| Settings validation errors | Check that the original `.env` is in the project root |
| TiDB hostname cannot be resolved | Check the TiDB hostname and DNS/network connection |
| TiDB connection timeout | Check database availability, connection details, and its network access settings |
| Tutor or video fails at port 5173 | Keep FastAPI running on port 8000 and check its terminal output |
| Old frontend appears at port 8000 | Run the React build and restart FastAPI |
| Port 5173 is occupied | Stop the previous Vite terminal, then run the development command again |
| Tutor has no relevant sources | Check that the original knowledge table contains indexed topic content |

## Verification

The production frontend build, SSE parser regression checks, and isolated account integration checks were run. Browser checks covered all subject pages, search, filters, registration, login, session restoration, logout, streamed reply rendering, source links, and the mobile navigation and chat layout. Account tests used an isolated database, and tutor UI tests used a simulated model response. The parser checks cover split event boundaries, split Unicode characters, interrupted streams, and server errors. Account checks cover registration, duplicate emails, incorrect passwords, login cookies, logout, and migration of legacy passwords.

The supplied TiDB hostname could not resolve from the build environment. Live TiDB and OpenAI-backed answers therefore require verification on your machine using the existing credentials.
