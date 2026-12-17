# TaskFlow — Frontend

React + TypeScript (strict) + Vite frontend for the Task Management System, built against the
Django REST backend in `../backend`.

## Stack

React 19 · Vite · TypeScript (strict) · Tailwind CSS v4 · React Router v7 · Axios ·
TanStack Query v5 · React Hook Form + Zod · Context API (auth) · Lucide React

## Getting started

```bash
npm install
cp .env.example .env   # adjust VITE_API_BASE_URL if the backend runs elsewhere
npm run dev
```

Build for production with `npm run build`; type-check only with `npx tsc -b`.

## ⚠️ Backend prerequisites before this app fully works

The frontend was built by reading the actual Django code (models, serializers, views,
permissions, urls) rather than assuming an API shape. Two categories of backend work remain:

### 1. CORS is not configured

`backend/Task_management/config/settings.py` has no `django-cors-headers` entry in
`INSTALLED_APPS`/`MIDDLEWARE`. Until that's added, the browser will block every request from
`http://localhost:5173` to `http://127.0.0.1:8000`. Add `django-cors-headers` and allow the Vite
origin in development.

### 2. Endpoints this frontend calls that don't exist on the backend yet

Every one of these is a single named constant in `src/api/*Api.ts`, marked `// TODO(backend):` —
wiring them up is a one-line change per endpoint once the backend adds the route:

| Module | Missing route | Purpose |
|---|---|---|
| `authApi` | `GET /api/users/me/` | Restore the session on page reload |
| `authApi` | `POST /api/users/manager-signup/` | `/manager-signup` page |
| `employeeApi` | `GET/PATCH /api/users/api/employees/:id/` | Employee detail & edit |
| `employeeApi` | `POST /api/users/api/employees/:id/deactivate/` | Deactivate action |
| `employeeApi` | `GET /api/users/hierarchy/` | `/hierarchy` page |
| `taskApi` | `GET /api/tasks/` | Manager's "All Tasks" page |
| `taskApi` | `GET/PATCH /api/tasks/:id/` | Task detail & edit |
| `taskApi` | `PATCH /api/tasks/:id/status/` | Status-advance action (the view class `ChangeTaskStatusAPIView` already exists in `apps/tasks/api/views/task_views.py` — it's just never routed in `urls.py`) |
| `taskApi` | `GET /api/tasks/pending-approvals/` | Approvals page |
| `taskApi` | `POST /api/tasks/:id/approve/` and `/reject/` | Approve/reject actions |

### 3. Existing bugs that will surface once CORS is fixed

- `GetAllEmployeesAPIView` (the Manager's employee list) is unreachable: `users/urls.py`
  registers `"api/employees/"` twice — once for `CreateEmployeeAPIView` (POST) and once for it
  (GET). Django always routes to the first match regardless of HTTP method, so a GET request
  currently hits `CreateEmployeeAPIView` and gets `405 Method Not Allowed`. Fix by giving the
  list view its own path (or merging both into one `ListCreateAPIView`).
- `GetMyTasksAPIView` and `GetMyTeamTasksAPIView` pass `manu=True` instead of `many=True` to the
  serializer — this will raise, not silently misbehave.
- `CreateNewTaskAPIView` calls `CreateTaskSerializer(request.data)` instead of
  `CreateTaskSerializer(data=request.data)`, so `is_valid()` will not validate the submitted data
  as intended.

None of the above were changed from this folder — the task was frontend-only — but they'll need
addressing in `backend/` before the corresponding pages work end to end.

## Project structure

```
src/
├── api/            Axios client + one module per resource (auth/employee/task)
├── app/            Router and TanStack Query client setup
├── components/     Reusable, feature-agnostic UI (feedback, forms, layout, tables, ui)
├── features/       Feature-specific logic & composed UI (auth, dashboard, employees, hierarchy, tasks)
├── hooks/          Cross-cutting hooks (useAuth, useDebounce)
├── pages/          Thin route components that compose feature UI
├── routes/         ProtectedRoute / RoleRoute guards
├── types/          Domain models, string-union enums matching the Django TextChoices exactly
└── utils/          Formatting, labels, error parsing, pagination helpers
```

## Auth model

- Access token: kept in memory only (`src/api/tokenStore.ts`), never persisted.
- Refresh token: kept in `sessionStorage` (survives a reload, cleared when the tab closes) —
  the backend issues raw JWTs in the response body rather than an httpOnly cookie, so this is
  the least-bad option available purely on the client.
- Axios response interceptor retries a single in-flight refresh on `401`, then logs out if the
  refresh itself fails.

## What's UX-only vs. enforced

`ProtectedRoute` and `RoleRoute` prevent direct URL access on the client and shape navigation —
but the Django backend's permission classes (`IsManager`, `IsTeamLeader`, `IsDeveloper`) remain
the actual security boundary, as required by the spec.
