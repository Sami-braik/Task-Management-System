import { Routes, Route } from 'react-router-dom'
import { ProtectedRoute } from '@/routes/ProtectedRoute'
import { RoleRoute } from '@/routes/RoleRoute'
import { AppLayout } from '@/components/layout/AppLayout'

import { HomePage } from '@/pages/HomePage'
import { LoginPage } from '@/pages/LoginPage'
import { ManagerSignupPage } from '@/pages/ManagerSignupPage'
import { UnauthorizedPage } from '@/pages/UnauthorizedPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

import { DashboardPage } from '@/pages/DashboardPage'
import { ProfilePage } from '@/pages/ProfilePage'
import { MyTasksPage } from '@/pages/MyTasksPage'
import { TaskDetailPage } from '@/pages/TaskDetailPage'
import { TaskNewPage } from '@/pages/TaskNewPage'
import { TaskProposePage } from '@/pages/TaskProposePage'
import { TaskPersonalNewPage } from '@/pages/TaskPersonalNewPage'
import { TaskEditPage } from '@/pages/TaskEditPage'

import { MyDevelopersPage } from '@/pages/MyDevelopersPage'
import { TeamTasksPage } from '@/pages/TeamTasksPage'
import { ApprovalsPage } from '@/pages/ApprovalsPage'

import { EmployeesListPage } from '@/pages/EmployeesListPage'
import { EmployeeNewPage } from '@/pages/EmployeeNewPage'
import { EmployeeDetailPage } from '@/pages/EmployeeDetailPage'
import { EmployeeEditPage } from '@/pages/EmployeeEditPage'
import { HierarchyPage } from '@/pages/HierarchyPage'
import { AllTasksPage } from '@/pages/AllTasksPage'

export function AppRouter() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/manager-signup" element={<ManagerSignupPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      {/* Authenticated */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/tasks/:taskId" element={<TaskDetailPage />} />

          {/* GetMyTasksAPIView now serves Developers, Team Leaders, and
              Managers (a Manager's own personal tasks). */}
          <Route element={<RoleRoute allow={['TEAM_LEADER', 'DEVELOPER', 'MANAGER']} />}>
            <Route path="/my-tasks" element={<MyTasksPage />} />
          </Route>

          {/* Assign directly (auto-approved): Team Leader -> their Developer,
              or Manager -> a Team Leader or Developer. POST team/tasks/. */}
          <Route element={<RoleRoute allow={['TEAM_LEADER', 'MANAGER']} />}>
            <Route path="/tasks/new" element={<TaskNewPage />} />
          </Route>

          {/* Propose (needs approval): Developer or Team Leader. POST tasks/. */}
          <Route element={<RoleRoute allow={['TEAM_LEADER', 'DEVELOPER']} />}>
            <Route path="/tasks/propose" element={<TaskProposePage />} />
          </Route>

          {/* Manager's personal tasks: self-assigned, auto-approved, no
              review step. POST tasks/my/. */}
          <Route element={<RoleRoute allow={['MANAGER']} />}>
            <Route path="/tasks/personal/new" element={<TaskPersonalNewPage />} />
          </Route>

          <Route element={<RoleRoute allow={['MANAGER', 'TEAM_LEADER']} />}>
            <Route path="/tasks/:taskId/edit" element={<TaskEditPage />} />
            <Route path="/approvals" element={<ApprovalsPage />} />
          </Route>

          <Route element={<RoleRoute allow={['TEAM_LEADER']} />}>
            <Route path="/my-developers" element={<MyDevelopersPage />} />
            <Route path="/team-tasks" element={<TeamTasksPage />} />
          </Route>

          {/* Viewable by a Manager (any employee) or a Team Leader (their
              own Developers, e.g. from /my-developers). GET employees/:id/. */}
          <Route element={<RoleRoute allow={['MANAGER', 'TEAM_LEADER']} />}>
            <Route path="/employees/:employeeId" element={<EmployeeDetailPage />} />
          </Route>

          <Route element={<RoleRoute allow={['MANAGER']} />}>
            <Route path="/employees" element={<EmployeesListPage />} />
            <Route path="/employees/new" element={<EmployeeNewPage />} />
            <Route path="/employees/:employeeId/edit" element={<EmployeeEditPage />} />
            <Route path="/hierarchy" element={<HierarchyPage />} />
            <Route path="/tasks" element={<AllTasksPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
