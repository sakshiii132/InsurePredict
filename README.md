# 🩺 InsurePredict

### Intelligent Medical Insurance Cost Prediction Platform

\<p align="center">
&#x20; \<strong>Predict. Analyze. Understand.\</strong>
&#x20; \<br/>
&#x20; An end-to-end Machine Learning application that predicts medical insurance charges using customer information, with an interactive dashboard and persistent prediction history.
\</p>

\<p align="center">
&#x20; \<a href="[https://insure-predict-phi.vercel.app/](https://insure-predict-phi.vercel.app/)">
&#x20;   \<img src="[https://img.shields.io/badge/🌐\_Live_Demo-Visit_Application-2563EB?style=for-the-badge](https://img.shields.io/badge/🌐_Live_Demo-Visit_Application-2563EB?style=for-the-badge)" alt="Live Demo"/>
&#x20; \</a>
&#x20; \<a href="[https://github.com/sakshiii132/InsurePredict](https://github.com/sakshiii132/InsurePredict)">
&#x20;   \<img src="[https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge\&logo=github)" alt="GitHub"/>
&#x20; \</a>
&#x20; \<a href="[https://insurepredict-l9k1.onrender.com/docs](https://insurepredict-l9k1.onrender.com/docs)">
&#x20;   \<img src="[https://img.shields.io/badge/API-Swagger_Docs-009688?style=for-the-badge&logo=fastapi](https://img.shields.io/badge/API-Swagger_Docs-009688?style=for-the-badge\&logo=fastapi)" alt="API Docs"/>
&#x20; \</a>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Status-Deployed-success?style=flat-square](https://img.shields.io/badge/Status-Deployed-success?style=flat-square)"/>
&#x20; \<img src="[https://img.shields.io/badge/Python-3.14-3776AB?style=flat-square&logo=python&logoColor=white](https://img.shields.io/badge/Python-3.14-3776AB?style=flat-square\&logo=python\&logoColor=white)"/>
&#x20; \<img src="[https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black](https://img.shields.io/badge/React-19-61DAFB?style=flat-square\&logo=react\&logoColor=black)"/>
&#x20; \<img src="[https://img.shields.io/badge/FastAPI-Backend-009688?style=flat-square&logo=fastapi&logoColor=white](https://img.shields.io/badge/FastAPI-Backend-009688?style=flat-square\&logo=fastapi\&logoColor=white)"/>
&#x20; \<img src="[https://img.shields.io/badge/Docker-Containerized-2496ED?style=flat-square&logo=docker&logoColor=white](https://img.shields.io/badge/Docker-Containerized-2496ED?style=flat-square\&logo=docker\&logoColor=white)"/>
\</p>

---

## ✨ 01. What is InsurePredict?

InsurePredict is a full-stack Machine Learning project designed to estimate medical insurance charges based on customer information.

Instead of providing only a machine-learning prediction in a notebook, this project turns the trained model into an interactive web application.

Users can enter customer details, receive a predicted insurance charge, explore prediction analytics and review previously generated predictions.

**The goal:** Demonstrate how a Machine Learning model can be developed, integrated into a backend API, connected to a frontend, stored in a database and deployed as a working application.

> This application is an educational prediction project. Its estimates are not official insurance quotes or medical advice.

## 🌟 02. Live Application

| Component            | Link                                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| 🌐 Web Application   | [https://insure-predict-phi.vercel.app/](https://insure-predict-phi.vercel.app/)                 |
| ⚙️ Backend API       | [https://insurepredict-l9k1.onrender.com](https://insurepredict-l9k1.onrender.com)               |
| 📘 API Documentation | [https://insurepredict-l9k1.onrender.com/docs](https://insurepredict-l9k1.onrender.com/docs)     |
| ❤️ Health Endpoint   | [https://insurepredict-l9k1.onrender.com/health](https://insurepredict-l9k1.onrender.com/health) |
| 💻 Source Code       | [https://github.com/sakshiii132/InsurePredict](https://github.com/sakshiii132/InsurePredict)     |

**Deployment architecture:**

- Frontend: Vercel
- Backend: Render
- Database: Neon PostgreSQL
- Container registry: GitHub Container Registry

*Note: The free backend hosting plan may spin down after inactivity, so the first request can take longer.*

---

## 🚀 03. Key Features

### 🧮 Insurance Cost Prediction

- Enter customer information through an interactive form.
- Generate an estimated insurance charge using a trained Scikit-learn model.
- Perform backend-side feature engineering.
- Receive predictions through a REST API.

### 📊 Dashboard & Analytics

- View prediction activity.
- Explore saved prediction records.
- Review insurance prediction statistics and visualizations.

### 📜 Prediction History

- Store customer inputs and predicted charges in PostgreSQL.
- Retrieve previously generated predictions.
- Maintain persistent records using SQLAlchemy.

### 🔌 Backend API

- FastAPI-powered REST API.
- Pydantic request and response validation.
- Health-check endpoint.
- Interactive Swagger documentation.

### 🐳 Dockerized Application

- Separate frontend and backend Docker images.
- PostgreSQL container.
- Docker Compose orchestration.
- Persistent database volume.

### ⚙️ CI/CD Automation

- GitHub Actions workflows.
- Backend dependency and import validation.
- Frontend production build.
- Docker image build verification.
- Automatic Docker image publishing to GitHub Container Registry after successful CI.

---

## 🛠️ 04. Technology Stack

### Frontend

\<p>
&#x20; \<img src="[https://skillicons.dev/icons?i=react,vite,tailwind,js,html,css&theme=light](https://skillicons.dev/icons?i=react,vite,tailwind,js,html,css\&theme=light)" alt="Frontend technologies"/>
\</p>

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| React        | Component-based user interface      |
| Vite         | Frontend development and build tool |
| Tailwind CSS | UI styling                          |
| React Router | Application navigation              |
| Recharts     | Charts and visualizations           |
| Lucide React | Interface icons                     |

### Backend & Machine Learning

\<p>
&#x20; \<img src="[https://skillicons.dev/icons?i=python,fastapi,sklearn&theme=light](https://skillicons.dev/icons?i=python,fastapi,sklearn\&theme=light)" alt="Backend technologies"/>
\</p>

| Technology   | Purpose                    |
| ------------ | -------------------------- |
| Python       | Backend and ML development |
| FastAPI      | REST API                   |
| Scikit-learn | Machine Learning model     |
| Pandas       | Data processing            |
| NumPy        | Numerical operations       |
| Joblib       | Model serialization        |
| Pydantic     | Request validation         |

### Database & ORM

\<p>
&#x20; \<img src="[https://skillicons.dev/icons?i=postgresql&theme=light](https://skillicons.dev/icons?i=postgresql\&theme=light)" alt="PostgreSQL"/>
\</p>

| Technology | Purpose             |
| ---------- | ------------------- |
| PostgreSQL | Relational database |
| SQLAlchemy | Database ORM        |
| Psycopg    | PostgreSQL driver   |
| Alembic    | Database migrations |

### DevOps & Deployment

\<p>
&#x20; \<img src="[https://skillicons.dev/icons?i=docker,github,githubactions,vercel&theme=light](https://skillicons.dev/icons?i=docker,github,githubactions,vercel\&theme=light)" alt="DevOps technologies"/>
\</p>

| Technology                | Purpose                       |
| ------------------------- | ----------------------------- |
| Docker                    | Application containerization  |
| Docker Compose            | Multi-container orchestration |
| Git & GitHub              | Version control               |
| GitHub Actions            | CI/CD automation              |
| GitHub Container Registry | Docker image publishing       |
| Render                    | Backend hosting               |
| Vercel                    | Frontend hosting              |
| Neon                      | Hosted PostgreSQL             |

---

## 🏗️ 05. System Architecture

The application follows a frontend-backend-database architecture.

```mermaid
flowchart TD
    A["👤 User"] --> B["⚛️ React Frontend"]
    B --> C["⚡ FastAPI REST API"]
    C --> D["📋 Pydantic Validation"]
    D --> E["⚙️ Feature Engineering"]
    E --> F["🤖 Scikit-learn Model"]
    F --> G["💰 Predicted Insurance Charges"]
    G --> H["🗄️ SQLAlchemy ORM"]
    H --> I[("🐘 PostgreSQL Database")]
    G --> J["📊 Frontend Results"]
    I --> K["📜 Prediction History"]
    K --> B
```

### How the application works

1. A user enters age, sex, BMI, number of children, smoking status and region.
2. React sends the information to the FastAPI backend.
3. Pydantic validates the incoming request.
4. The backend performs the required feature engineering.
5. The trained Machine Learning model generates an estimated insurance charge.
6. The customer information and prediction are saved in PostgreSQL.
7. The prediction result is returned to the frontend.
8. The dashboard and history pages display stored information.

---

## 🧠 06. Machine Learning Workflow

The Machine Learning component follows a structured workflow.

```mermaid
flowchart TD
    A["📂 Insurance Dataset"] --> B["🔍 Data Exploration"]
    B --> C["🧹 Data Preparation"]
    C --> D["⚙️ Feature Engineering"]
    D --> E["🤖 Model Training"]
    E --> F["📏 Model Evaluation"]
    F --> G["💾 Serialized Model"]
    G --> H["⚡ FastAPI Integration"]
    H --> I["💰 Insurance Cost Prediction"]
```

### Input Features

| Feature  | Description                   |
| -------- | ----------------------------- |
| Age      | Customer age                  |
| Sex      | Customer sex                  |
| BMI      | Body Mass Index               |
| Children | Number of dependents          |
| Smoker   | Smoking status                |
| Region   | Customer's residential region |

### Feature Engineering

The backend prepares additional model features, including:

- Binary encoding of categorical values.
- Obesity indicator based on BMI.
- Age-squared feature.
- Smoker and obesity interaction.
- Smoker and BMI interaction.
- Region indicator variables.

The backend maintains the trained model's expected feature order before prediction.

### Model Evaluation

The repository includes a Machine Learning analysis notebook and a serialized Scikit-learn model.

Model evaluation metrics such as MAE, RMSE and R² should be reported here once verified against the final trained model. No unverified accuracy score is claimed.

---

## 🧱 07. How the Project Was Built

The project was developed in stages, moving from data analysis to a deployed application.

| Phase                 | Development work                                                                                               |
| --------------------- | -------------------------------------------------------------------------------------------------------------- |
| 01 — Data Analysis    | Explored the insurance dataset and investigated relationships between customer features and insurance charges. |
| 02 — Machine Learning | Prepared features, trained the model and serialized it for application use.                                    |
| 03 — Backend          | Developed FastAPI endpoints for prediction, health checks and prediction history.                              |
| 04 — Database         | Integrated PostgreSQL using SQLAlchemy and Alembic migrations.                                                 |
| 05 — Frontend         | Built the React interface, prediction form, dashboard and history pages.                                       |
| 06 — Integration      | Connected frontend requests to backend endpoints and integrated prediction storage.                            |
| 07 — Containerization | Created Dockerfiles and Docker Compose configuration.                                                          |
| 08 — CI/CD            | Implemented GitHub Actions for validation, builds and container image publishing.                              |
| 09 — Deployment       | Deployed the frontend, backend and PostgreSQL database using cloud services.                                   |

---

## 📁 08. Project Structure

```text
InsurePredict/
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── cd.yml
│
├── backend/
│   ├── models/
│   ├── main.py
│   ├── model.py
│   ├── schemas.py
│   ├── database.py
│   ├── models_db.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   └── pages/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── alembic/
│   └── versions/
│
├── models/
│
├── Dockerfile
├── docker-compose.yml
├── alembic.ini
├── .env.docker.example
├── .gitignore
├── COMMANDS.md
├── Insurance_analysis.ipynb
└── insurance.csv
```

---

## 💻 09. Run Locally

### Requirements

- Python 3.14
- Node.js
- Git
- Docker Desktop
- VS Code

### Option A — Docker (Recommended)

**Step 1. Clone the repository**

```powershell
git clone https://github.com/sakshiii132/InsurePredict.git

cd InsurePredict
```

**Step 2. Create the environment file**

```powershell
Copy-Item .env.docker.example .env.docker
```

Open `.env.docker` and configure your own local PostgreSQL password.

Make sure the password in `DATABASE_URL` matches `POSTGRES_PASSWORD`.

**Step 3. Build and start the application**

```powershell
docker compose up --build -d
```

**Step 4. Check the containers**

```powershell
docker compose ps
```

**Step 5. Open the application**

| Service      | Local URL                                                    |
| ------------ | ------------------------------------------------------------ |
| Frontend     | [http://localhost:5174](http://localhost:5174)               |
| Backend      | [http://localhost:8001](http://localhost:8001)               |
| API Docs     | [http://localhost:8001/docs](http://localhost:8001/docs)     |
| Health Check | [http://localhost:8001/health](http://localhost:8001/health) |

**Stop the application**

```powershell
docker compose down
```

### Option B — Manual Setup

For detailed PowerShell instructions, backend setup, frontend setup, environment configuration and useful development commands, see:

📖 [COMMANDS.md – Complete Setup Guide](COMMANDS.md)

---

## 🔌 10. API Endpoints

| Method | Endpoint       | Description                           |
| ------ | -------------- | ------------------------------------- |
| GET    | `/`            | API welcome information               |
| GET    | `/health`      | Backend and database health           |
| POST   | `/predict`     | Generate an insurance cost prediction |
| GET    | `/predictions` | Retrieve saved prediction history     |

Interactive API documentation:

[Open Swagger UI](https://insurepredict-l9k1.onrender.com/docs)

---

## ⚙️ 11. CI/CD Pipeline

GitHub Actions automates important development and delivery tasks.

### Continuous Integration

Triggered by pushes and pull requests to the `main` and `develop` branches.

The workflow performs:

1. Repository checkout.
2. Python environment setup.
3. Backend dependency installation.
4. Backend import validation.
5. Node.js setup.
6. Frontend dependency installation.
7. Frontend production build.
8. Docker image build verification.

### Continuous Delivery

After successful CI on `main`:

- Builds the backend Docker image.
- Builds the frontend Docker image.
- Publishes both images to GitHub Container Registry.
- Tags images with `latest` and the source commit SHA.

---

## 🔐 12. Security & Configuration

- Environment variables are used for sensitive configuration.
- Database credentials are not intended to be committed to Git.
- CORS is configured for local development and the deployed frontend.
- Docker services use isolated containers.
- Database schema changes are managed through Alembic.

**Important production considerations:**

Before using this application with unrelated public users, implement authentication, authorization and per-user prediction-history isolation. The current prediction-history API does not yet establish individual user access control.

Do not enter real personal, financial or sensitive customer information into the public demo.

---

## 🗺️ 13. Future Improvements

The following are planned enhancements, not claims about currently implemented functionality.

- [ ] User authentication and role-based access control.
- [ ] Private prediction history for each user.
- [ ] Expanded automated backend and frontend tests.
- [ ] Model evaluation dashboard with verified metrics.
- [ ] Model versioning and experiment tracking.
- [ ] Prediction explainability using SHAP.
- [ ] Model drift and data-quality monitoring.
- [ ] Improved application logging and monitoring.
- [ ] More detailed deployment and architecture documentation.

---

## 🤝 14. Contributing

Contributions, suggestions and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your changes locally.
5. Submit a pull request.

```bash
git checkout -b feature/your-feature-name

git add .

git commit -m "Add: your feature description"

git push origin feature/your-feature-name
```

---

## 👩‍💻 15. Developer

**Developed by Sakshi Parab**

Interested in Machine Learning, Data Science, AI Engineering and building end-to-end intelligent applications.

\<p>   \<a href="[https://github.com/sakshiii132](https://github.com/sakshiii132)">     \<img src="[https://img.shields.io/badge/GitHub-sakshiii132-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-sakshiii132-181717?style=for-the-badge\&logo=github)" alt="GitHub Profile"/>   \</a>   \<a href="[https://github.com/sakshiii132/InsurePredict](https://github.com/sakshiii132/InsurePredict)">     \<img src="[https://img.shields.io/badge/Project-InsurePredict-blue?style=for-the-badge&logo=github](https://img.shields.io/badge/Project-InsurePredict-blue?style=for-the-badge\&logo=github)" alt="Project Repository"/>   \</a> \</p>

---

\<p align="center">   \<strong>Built with Python, Machine Learning and a passion for turning data into useful applications.\</strong>   \<br/>   ⭐ If you find this project interesting, consider giving the repository a star! \</p>
