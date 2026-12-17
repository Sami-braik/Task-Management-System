<div align="center">

# 🚀 TaskFlow — Task Management System

### A role-based task management platform for software development teams.

Organize teams, delegate responsibilities, manage task approvals, and track progress through a structured workflow.

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white)
![DRF](https://img.shields.io/badge/Django_REST_Framework-A30000?style=for-the-badge&logo=django&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![SQL Server](https://img.shields.io/badge/SQL_Server-CC2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

**3 User Roles • 18 API Endpoints • Layered Architecture • JWT Authentication**

[Overview](#-project-overview) •
[Features](#-key-features) •
[Architecture](#-system-architecture) •
[Installation](#-getting-started) •
[API Documentation](#-api-documentation) •
[Roadmap](#-future-improvements)

</div>

---

## 📖 Project Overview

**TaskFlow** is a full-stack task management system designed to simulate how software development teams organize, assign, approve, and track work within a company.

The platform follows a three-level organizational hierarchy consisting of **Managers, Team Leaders, and Developers**. Each role has specific responsibilities, permissions, and access to relevant resources.

The project focuses on applying software engineering principles through a practical business application, with particular attention to backend architecture, business logic, access control, and maintainability.

---

## 🎯 Project Objectives

- Build a complete full-stack application using modern web technologies.
- Apply layered architecture and separation of concerns.
- Implement Role-Based Access Control (RBAC).
- Design RESTful APIs with clear responsibilities.
- Implement authentication using JSON Web Tokens.
- Enforce business rules within the service layer.
- Manage relational data using Microsoft SQL Server.
- Handle task approvals and controlled status transitions.
- Build a maintainable foundation for future development.

---

## 💡 Problem Statement

Software development teams often face challenges when managing tasks across different organizational levels.

Common challenges include:

- Unclear task ownership and responsibilities.
- Unauthorized task modifications.
- Limited visibility into team progress.
- Unstructured task approval processes.
- Invalid or inconsistent task status updates.
- Difficulty tracking delegated and personal work separately.

TaskFlow addresses these challenges through a centralized platform that provides role-specific workspaces, hierarchical permissions, structured task approvals, and controlled task transitions.

---

## ✨ Key Features

### 🔐 Authentication & Authorization

- JWT-based authentication.
- Access and refresh token management.
- Refresh token blacklisting on logout.
- Role-Based Access Control (RBAC).
- Protected frontend routes.
- Backend permission validation.
- Automatic access token refresh.
- Employee account deactivation.

### 👥 Employee Management

- Create Team Leader and Developer accounts.
- Assign employees to their reporting leaders.
- View employee profiles.
- Update employee information.
- View organizational hierarchy.
- Access employee-specific tasks.
- Deactivate employee accounts.

### 📋 Task Management

- Create, retrieve, update, and delete tasks.
- Assign tasks directly to employees.
- Create personal tasks for managers.
- Submit task proposals.
- Define task priorities.
- Set task due dates.
- Track task progress.
- View personal and team tasks.
- Enforce task ownership and visibility rules.

### ✅ Task Approval Management

- Submit tasks for approval.
- Approve or reject pending proposals.
- Route proposals to the appropriate reviewer.
- Record the reviewer and review timestamp.
- Automatically assign approved proposals to their creators.
- Prevent unauthorized approval decisions.

### 📊 Role-Based Workspaces

- Personalized dashboards.
- Personal task management.
- Team task management.
- Employee management.
- Pending approval management.
- Organizational hierarchy visualization.
- Role-specific navigation.

---

## 🏢 Organizational Hierarchy

TaskFlow implements a three-level organizational structure.

```mermaid
flowchart TD
    M[👔 Manager]

    M --> TL1[👨‍💼 Team Leader 1]
    M --> TL2[👩‍💼 Team Leader 2]

    TL1 --> D1[👨‍💻 Developer 1]
    TL1 --> D2[👩‍💻 Developer 2]

    TL2 --> D3[👨‍💻 Developer 3]
    TL2 --> D4[👩‍💻 Developer 4]

    style M fill:#2563eb,color:#ffffff,stroke:#1d4ed8
    style TL1 fill:#7c3aed,color:#ffffff,stroke:#6d28d9
    style TL2 fill:#7c3aed,color:#ffffff,stroke:#6d28d9
    style D1 fill:#059669,color:#ffffff,stroke:#047857
    style D2 fill:#059669,color:#ffffff,stroke:#047857
    style D3 fill:#059669,color:#ffffff,stroke:#047857
    style D4 fill:#059669,color:#ffffff,stroke:#047857
```

### 👔 Manager

Managers are responsible for employee administration and organization-wide task management.

- Manage employees.
- Create Team Leaders and Developers.
- View all tasks.
- Assign tasks to Team Leaders and Developers.
- Review Team Leader proposals.
- Create personal tasks.
- View organizational hierarchy.
- Monitor employee tasks.

### 👨‍💼 Team Leader

Team Leaders are responsible for managing their assigned Developers.

- View their own Developers.
- Assign tasks to their Developers.
- Review Developer proposals.
- Monitor team tasks.
- Submit personal task proposals.
- Manage assigned tasks.

### 👨‍💻 Developer

Developers are responsible for completing their assigned work.

- View personal tasks.
- Submit task proposals.
- Track approval decisions.
- Update assigned task progress.
- View task details.
- Delete tasks they created, subject to backend rules.

---

## 🛡️ Role-Based Access Control

The following table summarizes the main permissions implemented in the system.

| Permission | Manager | Team Leader | Developer |
|---|:---:|:---:|:---:|
| View personal tasks | ✅ | ✅ | ✅ |
| View all company tasks | ✅ | ❌ | ❌ |
| Manage employees | ✅ | ❌ | ❌ |
| View own Developers | ❌ | ✅ | ❌ |
| View organizational hierarchy | ✅ | ❌ | ❌ |
| Assign tasks directly | ✅ | ✅ | ❌ |
| Create personal tasks directly | ✅ | ❌ | ❌ |
| Submit task proposals | ❌ | ✅ | ✅ |
| Review Team Leader proposals | ✅ | ❌ | ❌ |
| Review Developer proposals | ❌ | ✅ | ❌ |
| Update assigned task status | ✅ | ✅ | ✅ |
| Edit task details | ✅ | ✅ | ❌ |
| Delete any task | ✅ | ❌ | ❌ |
| Delete self-created tasks | ✅ | ✅ | ✅ |
| Deactivate employees | ✅ | ❌ | ❌ |

> [!NOTE]
> Permissions are also subject to ownership, reporting relationships, task visibility, and business rules enforced by the backend.

---

## 🔄 Task Management Workflow

TaskFlow supports three different task creation workflows.

### 1️⃣ Direct Task Assignment

Managers and Team Leaders can assign tasks directly to authorized employees.

```mermaid
flowchart TD
    A[Create Task] --> B[Select Employee]
    B --> C{Valid Assignment?}

    C -->|Yes| D[Automatically Approved]
    C -->|No| E[Assignment Rejected]

    D --> F[Assigned to Employee]
    F --> G[TODO]

    style D fill:#059669,color:#ffffff
    style E fill:#dc2626,color:#ffffff
    style G fill:#2563eb,color:#ffffff
```

### 2️⃣ Task Proposal & Approval

Developers and Team Leaders can propose tasks that require approval.

```mermaid
flowchart TD
    A[Submit Task Proposal] --> B[PENDING]

    B --> C{Creator Role}

    C -->|Developer| D[Team Leader Review]
    C -->|Team Leader| E[Manager Review]

    D --> F{Decision}
    E --> F

    F -->|Approve| G[APPROVED]
    F -->|Reject| H[REJECTED]

    G --> I[Assign to Original Creator]
    I --> J[TODO]

    style B fill:#d97706,color:#ffffff
    style G fill:#059669,color:#ffffff
    style H fill:#dc2626,color:#ffffff
    style J fill:#2563eb,color:#ffffff
```

### 3️⃣ Personal Task Creation

Managers can create personal tasks without requiring an additional approval process.

These tasks are automatically approved and assigned to the Manager who created them.

---

## 🔁 Task Lifecycle

TaskFlow implements controlled task status transitions to maintain a consistent workflow.

```mermaid
stateDiagram-v2
    [*] --> TODO

    TODO --> IN_PROGRESS : Start working

    IN_PROGRESS --> READY_FOR_TEST : Submit for testing

    READY_FOR_TEST --> IN_PROGRESS : Requires changes

    READY_FOR_TEST --> COMPLETED : Testing passed

    COMPLETED --> [*]
```

### Task Statuses

| Status | Description |
|---|---|
| ⚪ `TODO` | The task has not been started. |
| 🔵 `IN_PROGRESS` | The assignee is working on the task. |
| 🟠 `READY_FOR_TEST` | The task is ready for testing. |
| 🟢 `COMPLETED` | The task has been completed. |

### Approval Statuses

| Status | Description |
|---|---|
| 🟡 `PENDING` | Waiting for a review decision. |
| 🟢 `APPROVED` | Approved for execution. |
| 🔴 `REJECTED` | The proposal has been rejected. |

### Task Priorities

| Priority | Description |
|---|---|
| 🟢 `LOW` | Low-priority work. |
| 🟡 `MEDIUM` | Standard-priority work. |
| 🔴 `HIGH` | High-priority work. |

> [!IMPORTANT]
> Task approval and task progress are managed independently. A task must be approved before its assignee can update its progress.

---

## 🧩 Business Rules

Business rules are enforced within the backend service layer.

| ID | Business Rule |
|---|---|
| BR-01 | Every Developer must report to a Team Leader. |
| BR-02 | Every Team Leader must report to a Manager. |
| BR-03 | Only Managers can create employee accounts. |
| BR-04 | Team Leaders can assign tasks only to their own Developers. |
| BR-05 | Managers can assign tasks to Team Leaders and Developers. |
| BR-06 | Inactive employees cannot receive new direct assignments. |
| BR-07 | Developer proposals must be reviewed by their Team Leader. |
| BR-08 | Team Leader proposals must be reviewed by a Manager. |
| BR-09 | Only pending proposals can be reviewed. |
| BR-10 | Approved proposals are assigned to their original creators. |
| BR-11 | Only the assigned user can update task progress. |
| BR-12 | Only approved tasks can change their progress status. |
| BR-13 | Invalid task status transitions are rejected. |
| BR-14 | Completed tasks cannot be edited through the task details service. |
| BR-15 | Managers can delete any task. Other users can delete only tasks they created. |

---

## 🏗️ System Architecture

TaskFlow follows a **Layered Architecture** that separates presentation, business logic, and data access responsibilities.

The frontend and backend communicate through RESTful APIs using JSON.

```mermaid
flowchart TD

    subgraph Client["Frontend Layer"]
        A[React + TypeScript]
        B[React Router]
        C[TanStack Query]
        D[Axios HTTP Client]

        A --> B
        B --> C
        C --> D
    end

    subgraph Backend["Backend Layer"]
        E[Django REST Framework]
        F[Authentication and Permissions]
        G[Views and Serializers]
        H[Service Layer]
        I[Repository Layer]
        J[Django ORM]

        E --> F
        F --> G
        G --> H
        H --> I
        I --> J
    end

    subgraph Database["Database Layer"]
        K[(Microsoft SQL Server)]
    end

    D -->|REST API + JWT| E
    J --> K

    style A fill:#0891b2,color:#ffffff
    style E fill:#059669,color:#ffffff
    style H fill:#7c3aed,color:#ffffff
    style I fill:#2563eb,color:#ffffff
    style K fill:#dc2626,color:#ffffff
```

### Architecture Responsibilities

| Layer | Responsibility |
|---|---|
| Presentation Layer | Handles HTTP requests and responses. |
| Serialization Layer | Validates and transforms request and response data. |
| Permission Layer | Controls access to protected resources. |
| Service Layer | Implements business rules and application logic. |
| Repository Layer | Encapsulates database queries and persistence operations. |
| Data Layer | Defines entities, relationships, and database mappings. |

### Why This Architecture?

- Clear separation of responsibilities.
- Centralized business logic.
- Reusable database operations.
- Reduced duplication.
- Easier maintenance.
- Improved testability.
- Clear boundaries between application components.

---

## 🧠 Software Engineering Concepts

The project applies the following software engineering concepts.

| Concept | Implementation |
|---|---|
| Separation of Concerns | Views, serializers, services, and repositories have distinct responsibilities. |
| Single Responsibility Principle | Components are organized around focused responsibilities. |
| Repository Pattern | Database access is organized into repository classes. |
| Service Layer Pattern | Business logic is centralized in service classes. |
| Role-Based Access Control | Access depends on user roles and permissions. |
| RESTful API Design | Resources are exposed through HTTP endpoints. |
| State Machine | Task progress follows predefined transitions. |
| Data Validation | Request validation is handled through DRF serializers. |
| Relational Modeling | Users and tasks are connected through foreign keys. |
| Token-Based Authentication | JWT access and refresh tokens manage authentication. |
| Client-Side State Management | TanStack Query manages server data and caching. |

---

## 🗄️ Database Design

The current business domain is built around two primary entities:

- **User**
- **Task**

A self-referencing relationship between users represents the organizational reporting hierarchy.

```mermaid
erDiagram

    USER {
        bigint id PK
        string username UK
        string email UK
        string first_name
        string last_name
        string password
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

### Database Relationships

| Relationship | Type | Description |
|---|---|---|
| User → User | One-to-Many | A leader can supervise multiple employees. |
| User → Created Tasks | One-to-Many | A user can create multiple tasks. |
| User → Assigned Tasks | One-to-Many | A user can receive multiple tasks. |
| User → Reviewed Tasks | One-to-Many | A user can review multiple proposals. |

### Data Integrity

- Unique usernames and email addresses.
- Foreign key relationships.
- Protected task creator references.
- Nullable assignee and reviewer references.
- Automatic creation and update timestamps.
- Employee deactivation support.

---

## 🛠️ Technology Stack

### Backend

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| Django | Web application framework |
| Django REST Framework | REST API development |
| Simple JWT | Authentication and token management |
| Django ORM | Database interaction |
| MSSQL Django | SQL Server database integration |
| PyODBC | SQL Server connectivity |
| Django CORS Headers | Cross-origin request configuration |
| Python Dotenv | Environment configuration |

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | User interface development |
| TypeScript | Static type checking |
| Vite | Development server and build tooling |
| Tailwind CSS | Styling |
| React Router | Client-side routing |
| TanStack Query | Server state management and caching |
| Axios | HTTP communication |
| React Hook Form | Form management |
| Zod | Schema validation |
| Lucide React | Icons |
| Context API | Authentication state management |

### Database & Development Tools

| Technology | Purpose |
|---|---|
| Microsoft SQL Server | Relational database |
| SQL Server Management Studio | Database administration |
| Git | Version control |
| GitHub | Source code hosting |
| Postman | API testing |
| Visual Studio Code | Development environment |

---

## 📂 Project Structure

The following structure highlights the main application components.

```text
Task-Management-System/
│
├── backend/
│   ├── Task_management/
│   │   ├── apps/
│   │   │   │
│   │   │   ├── users/
│   │   │   │   ├── api/
│   │   │   │   │   ├── serializers/
│   │   │   │   │   └── views/
│   │   │   │   ├── models/
│   │   │   │   ├── repositories/
│   │   │   │   ├── services/
│   │   │   │   ├── permissions/
│   │   │   │   ├── migrations/
│   │   │   │   └── urls.py
│   │   │   │
│   │   │   └── tasks/
│   │   │       ├── api/
│   │   │       │   ├── serializers/
│   │   │       │   └── views/
│   │   │       ├── models/
│   │   │       ├── repositories/
│   │   │       ├── services/
│   │   │       ├── migrations/
│   │   │       └── urls.py
│   │   │
│   │   ├── common/
│   │   └── config/
│   │       ├── settings.py
│   │       ├── database.py
│   │       ├── urls.py
│   │       ├── asgi.py
│   │       └── wsgi.py
│   │
│   ├── .gitignore
│   └── manage.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.ts
│
└── README.md
```

---

## 🔒 Authentication Flow

TaskFlow uses JWT authentication with access and refresh tokens.

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant API as Django REST API
    participant DB as SQL Server

    User->>Frontend: Enter credentials
    Frontend->>API: POST /api/auth/login/
    API->>DB: Retrieve user
    DB-->>API: User record
    API->>API: Validate credentials
    API-->>Frontend: Access token, refresh token and user

    Frontend->>API: Request with Bearer token
    API->>API: Validate token and permissions
    API-->>Frontend: Protected resource

    Note over Frontend,API: Access token expires

    Frontend->>API: POST /api/auth/token/refresh/
    API-->>Frontend: New access token

    Frontend->>API: Retry original request
    API-->>Frontend: Protected resource

    User->>Frontend: Logout
    Frontend->>API: POST /api/auth/logout/
    API->>DB: Blacklist refresh token
    API-->>Frontend: Logout response
```

### Authentication Features

- JWT access and refresh tokens.
- Token expiration handling.
- Automatic token refresh through Axios interceptors.
- Shared refresh requests for concurrent authentication failures.
- Refresh token blacklisting.
- Backend permission checks.
- Role-specific frontend navigation.

---

## 🚀 Getting Started

Follow these instructions to run the project locally.

The following setup uses Windows PowerShell and SQL Server with Windows Authentication.

### 📌 Prerequisites

Install the following tools before starting:

- Python 3.14
- Node.js 22.12+ and npm
- Microsoft SQL Server
- Microsoft ODBC Driver 18 for SQL Server
- SQL Server Management Studio
- Git

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Sami-braik/Task-Management-System.git
```

```bash
cd Task-Management-System
```

### 2️⃣ Configure the Backend

Navigate to the backend directory.

```powershell
cd backend
```

Create a virtual environment.

```powershell
py -3.14 -m venv env
```

Activate the virtual environment.

```powershell
.\env\Scripts\Activate.ps1
```

Install the backend dependencies.

```powershell
python -m pip install Django==6.1 djangorestframework==3.18.0 djangorestframework-simplejwt==5.5.1 django-cors-headers==4.9.0 mssql-django==1.8.0 pyodbc==5.3.0 python-dotenv==1.2.3
```

### 3️⃣ Configure SQL Server

Create a development database using SQL Server Management Studio.

```sql
CREATE DATABASE TaskFlowDev;
```

Create a `.env` file inside the `backend/` directory, next to `manage.py`.

```dotenv
DB_ENGINE=mssql
DB_NAME=TaskFlowDev
DB_HOST=localhost
DB_DRIVER=ODBC Driver 18 for SQL Server
DB_TRUSTED_CONNECTION=yes
DB_EXTRA_PARAMS=TrustServerCertificate=yes
```

Update `DB_HOST` according to your SQL Server instance.

For SQL Server Express, the instance may look like this:

```dotenv
DB_HOST=localhost\SQLEXPRESS
```

> [!WARNING]
> Use the certificate configuration above only for local development. Never commit private environment files or database credentials to GitHub.

### 4️⃣ Apply Database Migrations

Run Django system checks.

```powershell
python manage.py check
```

Apply the database migrations.

```powershell
python manage.py migrate
```

Start the backend development server.

```powershell
python manage.py runserver
```

The backend will be available at:

```text
http://127.0.0.1:8000
```

### 5️⃣ Configure the Frontend

Open a new terminal inside the repository root.

```powershell
cd frontend
```

Create the frontend environment file.

```powershell
Copy-Item .env.example .env
```

Ensure the API URL is configured correctly.

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

Install dependencies.

```powershell
npm ci
```

Start the development server.

```powershell
npm run dev -- --port 5173 --strictPort
```

### 6️⃣ Access the Application

| Service | URL |
|---|---|
| 🌐 Frontend | http://localhost:5173 |
| ⚙️ Backend | http://127.0.0.1:8000 |
| 🔌 API Base URL | http://127.0.0.1:8000/api/ |
| 🛡️ Django Admin | http://127.0.0.1:8000/admin/ |
| 👤 Manager Registration | http://localhost:5173/manager-signup |

---

## 📡 API Documentation

### Base URL

```http
http://127.0.0.1:8000/api/
```

### Authentication Header

Protected endpoints require a valid JWT access token.

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

All endpoint paths below are relative to `/api/`.

### 🔐 Authentication Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/auth/login/` | Authenticate a user | Public |
| `POST` | `/auth/logout/` | Blacklist a refresh token | Authenticated |
| `POST` | `/auth/token/refresh/` | Refresh an access token | Refresh Token |
| `POST` | `/auth/signup/` | Create an employee account | Manager |
| `POST` | `/auth/manager-signup/` | Register a Manager | Public |

### 👥 Employee Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/employees/` | Retrieve employees | Manager |
| `GET` | `/employees/{id}/` | Retrieve employee details | Manager / Authorized Team Leader |
| `PATCH` | `/employees/{id}/` | Update employee information | Manager |
| `POST` | `/employees/{id}/deactivate/` | Deactivate an employee | Manager |
| `GET` | `/managers/` | Retrieve Managers | Manager |
| `GET` | `/team/developers/` | Retrieve assigned Developers | Team Leader |

### 📋 Task Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/tasks/` | Retrieve all tasks | Manager |
| `POST` | `/tasks/` | Submit a task proposal | Team Leader / Developer |
| `GET` | `/tasks/my/` | Retrieve personal tasks | Authenticated |
| `POST` | `/tasks/my/` | Create a personal task | Manager |
| `GET` | `/team/tasks/` | Retrieve team tasks | Team Leader |
| `POST` | `/team/tasks/` | Assign a task directly | Manager / Team Leader |
| `GET` | `/tasks/{id}/` | Retrieve task details | Authorized User |
| `PATCH` | `/tasks/{id}/` | Update task details | Manager / Authorized Team Leader |
| `DELETE` | `/tasks/{id}/` | Delete a task | Manager / Task Creator |
| `PATCH` | `/tasks/{id}/status/` | Update task progress | Assignee |
| `GET` | `/tasks/pending-approvals/` | Retrieve pending proposals | Manager / Team Leader |
| `PATCH` | `/tasks/{id}/approval/` | Approve or reject a proposal | Authorized Reviewer |
| `GET` | `/employees/{id}/tasks/` | Retrieve employee tasks | Manager / Authorized Team Leader |

> [!NOTE]
> The API contains 18 distinct URL patterns. Several endpoints support multiple HTTP methods.

---

## 📨 API Usage Examples

<details>
<summary><strong>🔐 User Login</strong></summary>

### Request

```http
POST /api/auth/login/
```

```json
{
  "username": "developer01",
  "password": "example-password"
}
```

### Example Response

```json
{
  "access": "<access_token>",
  "refresh": "<refresh_token>",
  "user": {
    "id": 3,
    "username": "developer01",
    "email": "developer@example.com",
    "first_name": "John",
    "last_name": "Smith",
    "role": "DEVELOPER"
  }
}
```

</details>

<details>
<summary><strong>📝 Submit a Task Proposal</strong></summary>

### Request

```http
POST /api/tasks/
```

```json
{
  "title": "Implement Password Reset API",
  "description": "Develop an endpoint for resetting user passwords.",
  "priority": "HIGH",
  "due_date": "2027-01-20T12:00:00Z"
}
```

### Expected Behavior

- The task is created with `PENDING` approval status.
- The initial progress status is `TODO`.
- The task remains unassigned until approval.
- The appropriate reviewer can access the proposal.

</details>

<details>
<summary><strong>📋 Assign a Task Directly</strong></summary>

### Request

```http
POST /api/team/tasks/
```

```json
{
  "title": "Implement Employee Search",
  "description": "Allow managers to search employees by username.",
  "priority": "MEDIUM",
  "assigned_to": 3,
  "due_date": "2027-01-25T12:00:00Z"
}
```

### Expected Behavior

- The employee is validated.
- Assignment permissions are checked.
- The task is automatically approved.
- The task becomes available to the assignee.

</details>

<details>
<summary><strong>✅ Approve a Task</strong></summary>

### Request

```http
PATCH /api/tasks/42/approval/
```

```json
{
  "approval_status": "APPROVED"
}
```

### Expected Behavior

- The proposal becomes approved.
- The original creator becomes the assignee.
- The reviewer and decision timestamp are recorded.

</details>

<details>
<summary><strong>❌ Reject a Task</strong></summary>

### Request

```http
PATCH /api/tasks/42/approval/
```

```json
{
  "approval_status": "REJECTED"
}
```

### Expected Behavior

- The proposal becomes rejected.
- The task remains unassigned.
- The review decision is recorded.

</details>

<details>
<summary><strong>🔄 Update Task Status</strong></summary>

### Request

```http
PATCH /api/tasks/42/status/
```

```json
{
  "status": "IN_PROGRESS"
}
```

### Validation Rules

- The user must be the task assignee.
- The task must be approved.
- The requested transition must be valid.

</details>

<details>
<summary><strong>🚪 User Logout</strong></summary>

### Request

```http
POST /api/auth/logout/
Authorization: Bearer <access_token>
```

```json
{
  "refresh": "<refresh_token>"
}
```

The submitted refresh token is blacklisted.

</details>

---

## 🌐 Application Pages

| Page | Description |
|---|---|
| 🏠 Home | Application introduction |
| 🔐 Login | User authentication |
| 📝 Manager Registration | Manager account creation |
| 📊 Dashboard | Role-specific overview |
| 👤 Profile | Current user information |
| 📋 My Tasks | Personal assignments and proposals |
| 👥 Team Tasks | Team work management |
| 🗂️ All Tasks | Organization-wide task management |
| ➕ New Task | Direct task assignment |
| 💡 Propose Task | Submit a task for approval |
| 📝 Personal Task | Create a Manager's personal task |
| 📄 Task Details | Detailed task information |
| ✏️ Edit Task | Update task information |
| ✅ Approvals | Review pending proposals |
| 👨‍💻 My Developers | Team Leader's Developers |
| 👥 Employees | Employee management |
| 👤 Employee Details | Employee information and tasks |
| 🏢 Hierarchy | Organizational structure |
| 🚫 Unauthorized | Access denied page |
| 🔍 Not Found | Invalid route handling |

---

## 🧪 Testing & Validation

### Backend System Checks

```powershell
python manage.py check
```

### Database Migration Status

```powershell
python manage.py showmigrations
```

### Frontend Code Analysis

```powershell
npm run lint
```

### Frontend Production Build

```powershell
npm run build
```

### Suggested Manual Test Scenarios

| ID | Scenario | Expected Result |
|---|---|---|
| TC-01 | Login with valid credentials | Authentication succeeds |
| TC-02 | Login with invalid credentials | Authentication fails |
| TC-03 | Developer accesses employee management | Access denied |
| TC-04 | Team Leader assigns work outside their team | Assignment rejected |
| TC-05 | Developer submits a proposal | Approval status becomes PENDING |
| TC-06 | Authorized Team Leader approves a proposal | Task assigned to its creator |
| TC-07 | User updates another employee's task status | Access denied |
| TC-08 | Task moves directly from TODO to COMPLETED | Transition rejected |
| TC-09 | User updates a pending task's progress | Update rejected |
| TC-10 | Reviewer attempts to approve an approved task | Review rejected |
| TC-11 | Manager assigns work to an inactive employee | Assignment rejected |
| TC-12 | User attempts to reuse a blacklisted refresh token | Refresh rejected |

> Automated unit and integration test coverage is planned as a future improvement.

---

## 🎮 Demo Scenario

To explore the main application workflow, follow this scenario.

### Step 1 — Manager

- Register a Manager account.
- Create a Team Leader.
- Create a Developer under that Team Leader.
- Assign a task to the Developer.

### Step 2 — Developer

- Log in using the Developer account.
- View assigned tasks.
- Submit a new task proposal.

### Step 3 — Team Leader

- Log in using the Team Leader account.
- Open the Approvals page.
- Review and approve the Developer's proposal.

### Step 4 — Developer

- Return to the Developer account.
- Open the approved task.
- Update its progress through the following workflow.

```text
TODO → IN_PROGRESS → READY_FOR_TEST → COMPLETED
```

### Step 5 — Manager

- Open the All Tasks page.
- Review task progress.
- Explore employee details and organizational hierarchy.

---

## ⚠️ Current Limitations

The current version is intended for local development and demonstration.

The following items should be addressed before production deployment:

- Move the Django secret key into environment configuration and rotate it.
- Disable Django debug mode.
- Configure production allowed hosts and CORS origins.
- Restrict public Manager registration.
- Add automated backend and frontend tests.
- Introduce production logging and monitoring.
- Configure secure production database connections.

---

## 🚧 Future Improvements

### Backend & Architecture

- [ ] Automated unit testing.
- [ ] API integration testing.
- [ ] Swagger and OpenAPI documentation.
- [ ] Pagination, filtering, and advanced search.
- [ ] Audit logs and task history.
- [ ] Centralized exception handling.
- [ ] Database query optimization.
- [ ] API rate limiting.
- [ ] Dependency management through a requirements file.

### Product Features

- [ ] Task comments and discussions.
- [ ] File attachments.
- [ ] Task dependencies.
- [ ] Task activity timeline.
- [ ] Email notifications.
- [ ] Real-time notifications.
- [ ] Password reset functionality.
- [ ] Kanban board.
- [ ] Employee performance analytics.
- [ ] Reporting and data export.

### DevOps & Infrastructure

- [ ] Docker containerization.
- [ ] Docker Compose environment.
- [ ] GitHub Actions CI/CD.
- [ ] Automated code quality checks.
- [ ] Production deployment.
- [ ] Application monitoring.

### Long-Term Improvements

- [ ] Multi-tenant architecture.
- [ ] Organization management.
- [ ] Department management.
- [ ] Configurable roles and permissions.
- [ ] Background task processing when required.
- [ ] Caching for frequently accessed resources.

---

## 📚 Learning Outcomes

This project provides practical experience in:

- Designing and implementing RESTful APIs.
- Structuring Django applications using layered architecture.
- Separating business logic from database operations.
- Implementing authentication and authorization.
- Designing relational database models.
- Managing hierarchical user relationships.
- Implementing business workflows and state transitions.
- Integrating React applications with Django REST APIs.
- Managing asynchronous server state.
- Working with Git branches and pull requests.
- Translating business requirements into software components.

---

## 👨‍💻 Author

### Sami Braik

Computer Science — Software Engineering Track  
An-Najah National University

[![GitHub](https://img.shields.io/badge/GitHub-Sami--braik-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Sami-braik)

---

<div align="center">

### ⭐ If you find this project useful, consider giving it a star!

Built with Python, Django, React, TypeScript and SQL Server.

</div>
