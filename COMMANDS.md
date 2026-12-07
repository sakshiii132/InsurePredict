# InsurePredict – Setup & Run Commands

This guide explains how to run InsurePredict locally using VS Code.

## 1. Prerequisites

Install:
- Git
- Python 3.14
- Node.js
- Docker Desktop
- VS Code

## 2. Clone the Repository

```powershell
git clone https://github.com/sakshiii132/InsurePredict.git
cd InsurePredict
```

Open the project in VS Code:

```powershell
code .
```

## 3. Recommended: Run Using Docker

Make sure Docker Desktop is running.

Create your local Docker environment file:

```powershell
Copy-Item .env.docker.example .env.docker
```

Configure the required environment variables in `.env.docker`. Use your own local PostgreSQL configuration. Never commit your `.env.docker` file or share database passwords.

Build and start the application:

```powershell
docker compose up --build -d
```

Check running containers:

```powershell
docker compose ps
```

View logs:

```powershell
docker compose logs -f
```

Open the application:

- Frontend: http://localhost:5174
- Backend API: http://localhost:8001
- API documentation: http://localhost:8001/docs
- Health check: http://localhost:8001/health

Stop the application:

```powershell
docker compose down
```

Stop and remove containers and volumes (this deletes local database data):

```powershell
docker compose down -v
```

**Warning:** Do not use the second command unless you intentionally want to delete your local database data.

## 4. Manual Setup (Without Docker)

### Backend

Open a PowerShell terminal in the project root:

```powershell
py -3.14 -m venv backend/venv
```

Activate the virtual environment:

```powershell
.\backend\venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
python -m pip install --upgrade pip
pip install -r backend/requirements.txt
```

Configure the backend environment variables, including your own PostgreSQL `DATABASE_URL`, using the project's environment configuration.

Run database migrations:

```powershell
alembic upgrade head
```

Start the backend:

```powershell
uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

### Frontend

Open a second PowerShell terminal:

```powershell
cd frontend
npm install
```

Create a local frontend environment file named `.env.local`:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```powershell
npm run dev
```

Open the local frontend URL printed by Vite, normally:

http://localhost:5173

## 5. Useful Development Commands

### Frontend production build

```powershell
cd frontend
npm run build
```

### Check Git status

```powershell
git status
```

### Pull the latest changes

```powershell
git pull origin main
```

### View Docker logs

```powershell
docker compose logs -f
```

## 6. Important Notes

- A PostgreSQL database is required.
- Each developer must configure their own environment variables and database.
- Never upload `.env`, `.env.local`, `.env.docker`, passwords, or database credentials to GitHub.
- The hosted Render database is not automatically available to local installations.
- Docker is the recommended setup for running the complete application.

---

**Project:** InsurePredict – Medical Insurance Cost Prediction System  
**Backend:** FastAPI, Python, Scikit-learn, PostgreSQL  
**Frontend:** React, Vite, Tailwind CSS  
**Database migrations:** Alembic  
**Containerization:** Docker