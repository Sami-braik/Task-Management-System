import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
})

/** Central place for query keys so invalidation stays consistent app-wide. */
export const queryKeys = {
  employees: ['employees'] as const,
  employee: (id: number) => ['employees', id] as const,
  employeeTasks: (id: number) => ['employees', id, 'tasks'] as const,
  myDevelopers: ['employees', 'my-developers'] as const,
  managers: ['employees', 'managers'] as const,
  myTasks: (ordering?: string) => ['tasks', 'mine', ordering] as const,
  teamTasks: (ordering?: string) => ['tasks', 'team', ordering] as const,
  allTasks: (ordering?: string) => ['tasks', 'all', ordering] as const,
  task: (id: number) => ['tasks', id] as const,
  pendingApprovals: (ordering?: string) => ['tasks', 'pending-approvals', ordering] as const,
}
