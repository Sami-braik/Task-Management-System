<div align="center">
  <img src="https://github.com/user-attachments/assets/229e425c-980d-4362-a3b2-53e951d93172"
       alt="TaskFlow - Hierarchical Task Management System"
       width="100%">
</div>

<br>
<div align="center">

# 🚀 TaskFlow — Task Management System

### A role-based task management platform for software development teams.

Manage employees, delegate tasks, streamline approvals, and track progress through structured business workflows.

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white)
![DRF](https://img.shields.io/badge/Django_REST_Framework-A30000?style=for-the-badge&logo=django&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL_Server-CC2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

**3 User Roles • 18 API Endpoints • Layered Architecture • JWT Authentication**

</div>

---

## 📖 Overview

**TaskFlow** is a full-stack task management system that simulates how software development teams organize work within a company.

It implements a three-level organizational hierarchy, role-based permissions, task delegation, approval workflows, and controlled task status transitions.

The project emphasizes **software engineering principles, maintainable backend architecture, business rule enforcement, and RESTful API design.**

---

## ✨ Key Features

- 🔐 **Authentication & Authorization** — JWT authentication, token refresh, blacklisting, and role-based access control.
- 👥 **Employee Management** — Create, update, deactivate, and organize employees within a reporting hierarchy.
- 📋 **Task Management** — Create, assign, update, and track tasks with priorities and deadlines.
- ✅ **Approval Workflow** — Submit proposals, approve or reject tasks, and record review decisions.
- 🔄 **Task State Management** — Enforce valid status transitions and prevent unauthorized updates.
- 📊 **Role-Based Dashboards** — Personalized workspaces for Managers, Team Leaders, and Developers.
- 🛡️ **Business Rule Validation** — Enforce ownership, permissions, and organizational relationships at the backend level.

---

## 🏢 Roles & Responsibilities

```mermaid
flowchart TD
    M[Manager] --> T1[Team Leader]
    M --> T2[Team Leader]
    T1 --> D1[Developer]
    T1 --> D2[Developer]
    T2 --> D3[Developer]
    T2 --> D4[Developer]

    style M fill:#2563eb,color:#fff
    style T1 fill:#7c3aed,color:#fff
    style T2 fill:#7c3aed,color:#fff
    style D1 fill:#059669,color:#fff
    style D2 fill:#059669,color:#fff
    style D3 fill:#059669,color:#fff
    style D4 fill:#059669,color:#fff
```

| Role | Responsibilities |
|---|---|
| 👔 **Manager** | Manage employees, assign tasks, review Team Leader proposals, and monitor organization-wide progress. |
| 👨‍💼 **Team Leader** | Manage team tasks, delegate work, review Developer proposals, and monitor team progress. |
| 👨‍💻 **Developer** | Submit task proposals, manage assigned work, and update task progress. |

---

## 🔄 Task Workflow

TaskFlow supports three task creation strategies:

- **Direct Assignment** — Managers and Team Leaders assign automatically approved tasks.
- **Task Proposal** — Developers and Team Leaders submit tasks for approval.
- **Personal Tasks** — Managers create and manage their own tasks.

```mermaid
flowchart TD
    A[Task Proposal] --> B{Approval Decision}

    B -->|Rejected| C[REJECTED]
    B -->|Approved| D[TODO]

    E[Direct Assignment] --> D
    F[Personal Task] --> D

    D --> G[IN_PROGRESS]
    G --> H[READY_FOR_TEST]
    H -->|Requires Changes| G
    H -->|Passed| I[COMPLETED]

    style C fill:#dc2626,color:#fff
    style D fill:#64748b,color:#fff
    style G fill:#2563eb,color:#fff
    style H fill:#d97706,color:#fff
    style I fill:#059669,color:#fff
```

### Core Business Rules

- Only authorized reviewers can approve or reject proposals.
- Approved proposals are assigned to their original creators.
- Team Leaders can assign tasks only to their own Developers.
- Only the assignee can update an approved task's progress.
- Invalid status transitions are rejected.
- Inactive employees cannot receive new direct assignments.

---

## 🏗️ System Architecture

TaskFlow follows a **Layered Architecture** that separates presentation, business logic, and data access responsibilities.

```mermaid
flowchart TD
    A[React + TypeScript] -->|REST API + JWT| B[Django REST Framework]
    B --> C[Views and Serializers]
    C --> D[Service Layer]
    D --> E[Repository Layer]
    E --> F[Django ORM]
    F --> G[(Microsoft SQL Server)]

    style A fill:#0891b2,color:#fff
    style B fill:#059669,color:#fff
    style D fill:#7c3aed,color:#fff
    style E fill:#2563eb,color:#fff
    style G fill:#dc2626,color:#fff
```

| Layer | Responsibility |
|---|---|
| **Presentation Layer** | HTTP requests, responses, serialization, and permissions. |
| **Service Layer** | Business logic, workflow validation, and authorization rules. |
| **Repository Layer** | Database queries and persistence operations. |
| **Data Layer** | Entity definitions, relationships, and database mappings. |

### 🧠 Engineering Principles

- Separation of Concerns (SoC)
- Single Responsibility Principle (SRP)
- Repository Pattern
- Service Layer Pattern
- Role-Based Access Control (RBAC)
- RESTful API Design
- State Machine-Based Workflow
- Relational Database Modeling

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| 🐍 **Backend** | Python, Django, Django REST Framework |
| ⚛️ **Frontend** | React 19, TypeScript, Vite, Tailwind CSS |
| 🗄️ **Database** | Microsoft SQL Server, Django ORM, PyODBC |
| 🔐 **Authentication** | JWT, Simple JWT |
| 🔄 **State Management** | TanStack Query, Context API |
| 📝 **Form Validation** | React Hook Form, Zod |
| 🌐 **API Communication** | Axios, REST APIs |
| 🔧 **Development Tools** | Git, GitHub, VS Code, SSMS |

---

## 🗄️ Database Design

The system uses a relational database with a self-referencing user hierarchy and multiple task ownership relationships.

```mermaid
erDiagram
    USER {
        bigint id PK
        string username UK
        string email UK
        string role
        bigint team_leader_id FK
        boolean is_active
    }

    TASK {
        bigint id PK
        string title
        string description
        string status
        string approval_status
        string priority
        bigint created_by_id FK
        bigint assigned_to_id FK
        bigint approved_by_id FK
        datetime due_date
        datetime approved_at
        datetime created_at
        datetime updated_at
    }

    USER o|--o{ USER : supervises
    USER ||--o{ TASK : creates
    USER o|--o{ TASK : receives
    USER o|--o{ TASK : reviews
```

---

## 📡 API Overview

The backend provides **18 distinct API endpoints** covering authentication, employee management, and task operations.

**Base URL:** `http://127.0.0.1:8000/api/`

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/auth/login/` | Authenticate user |
| `POST` | `/auth/logout/` | Blacklist refresh token |
| `POST` | `/auth/token/refresh/` | Refresh access token |
| `POST` | `/auth/signup/` | Create employee |
| `POST` | `/auth/manager-signup/` | Register Manager |
| `GET` | `/employees/` | Retrieve employees |
| `GET, PATCH` | `/employees/{id}/` | Retrieve or update employee |
| `POST` | `/employees/{id}/deactivate/` | Deactivate employee |
| `GET` | `/managers/` | Retrieve Managers |
| `GET` | `/team/developers/` | Retrieve team Developers |
| `GET, POST` | `/tasks/` | List tasks or submit proposal |
| `GET, POST` | `/tasks/my/` | Manage personal tasks |
| `GET, POST` | `/team/tasks/` | Manage team assignments |
| `GET, PATCH, DELETE` | `/tasks/{id}/` | Manage task details |
| `PATCH` | `/tasks/{id}/status/` | Update task progress |
| `PATCH` | `/tasks/{id}/approval/` | Approve or reject proposal |
| `GET` | `/tasks/pending-approvals/` | Retrieve pending approvals |
| `GET` | `/employees/{id}/tasks/` | Retrieve employee tasks |

Protected endpoints require a valid access token.

```http
Authorization: Bearer <access_token>
```

---

## 🚀 Getting Started

### Prerequisites

- Python 3.14
- Node.js 22.12+ and npm
- Microsoft SQL Server
- ODBC Driver 18 for SQL Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Sami-braik/Task-Management-System.git
cd Task-Management-System
```

### 2. Backend Setup

```powershell
cd backend

py -3.14 -m venv env

.\env\Scripts\Activate.ps1

pip install Django==6.1 djangorestframework==3.18.0 djangorestframework-simplejwt==5.5.1 django-cors-headers==4.9.0 mssql-django==1.8.0 pyodbc==5.3.0 python-dotenv==1.2.3
```

Create a SQL Server database and configure `backend/.env`.

```env
DB_ENGINE=mssql
DB_NAME=TaskFlowDev
DB_HOST=localhost
DB_DRIVER=ODBC Driver 18 for SQL Server
DB_TRUSTED_CONNECTION=yes
DB_EXTRA_PARAMS=TrustServerCertificate=yes
```

Apply migrations and start the server.

```powershell
python manage.py migrate
python manage.py runserver
```

### 3. Frontend Setup

Open a second terminal in the repository root.

```powershell
cd frontend

Copy-Item .env.example .env

npm ci

npm run dev
```

### 4. Access the Application

| Service | URL |
|---|---|
| 🌐 Frontend | http://localhost:5173 |
| ⚙️ Backend API | http://127.0.0.1:8000/api/ |
| 🛡️ Django Admin | http://127.0.0.1:8000/admin/ |

> [!NOTE]
> The current configuration targets local development. Review secret management, registration permissions, and deployment settings before production use.

---

## 🚧 Future Improvements

- [ ] Unit and Integration Testing
- [ ] Swagger / OpenAPI Documentation
- [ ] Docker & Docker Compose
- [ ] GitHub Actions CI/CD
- [ ] Task Comments and Attachments
- [ ] Real-Time Notifications
- [ ] Audit Logs and Task History
- [ ] Advanced Filtering and Pagination
- [ ] Analytics and Reporting
- [ ] Multi-Tenant Architecture

---

## 👨‍💻 Author

**Sami Braik**

Computer Science — Software Engineering Track  
An-Najah National University

[![GitHub](https://img.shields.io/badge/GitHub-Sami--braik-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Sami-braik)

---

<div align="center">

### ⭐ Star this repository if you find it useful!

</div>
