import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { taskApi } from '@/api/taskApi'
import { queryKeys } from '@/app/queryClient'
import type {
  AssignTaskInput,
  ChangeTaskStatusInput,
  CreatePersonalTaskInput,
  ProposeTaskInput,
  UpdateApprovalInput,
  UpdateTaskInput,
} from '@/types/task'

export function useMyTasks(ordering?: string) {
  return useQuery({
    queryKey: queryKeys.myTasks(ordering),
    queryFn: () => taskApi.getMyTasks(ordering),
  })
}

export function useTeamTasks(ordering?: string) {
  return useQuery({
    queryKey: queryKeys.teamTasks(ordering),
    queryFn: () => taskApi.getTeamTasks(ordering),
  })
}

export function useAllTasks(ordering?: string) {
  return useQuery({
    queryKey: queryKeys.allTasks(ordering),
    queryFn: () => taskApi.getAllTasks(ordering),
  })
}

export function usePendingApprovals(ordering?: string) {
  return useQuery({
    queryKey: queryKeys.pendingApprovals(ordering),
    queryFn: () => taskApi.getPendingApprovals(ordering),
  })
}

export function useTask(id: number) {
  return useQuery({
    queryKey: queryKeys.task(id),
    queryFn: () => taskApi.getById(id),
    enabled: Number.isFinite(id),
  })
}

function useInvalidateTasks() {
  const queryClient = useQueryClient()
  return () => void queryClient.invalidateQueries({ queryKey: ['tasks'] })
}

export function useAssignTask() {
  const invalidateTasks = useInvalidateTasks()
  return useMutation({
    mutationFn: (input: AssignTaskInput) => taskApi.assignTask(input),
    onSuccess: invalidateTasks,
  })
}

export function useProposeTask() {
  const invalidateTasks = useInvalidateTasks()
  return useMutation({
    mutationFn: (input: ProposeTaskInput) => taskApi.proposeTask(input),
    onSuccess: invalidateTasks,
  })
}

export function useCreatePersonalTask() {
  const invalidateTasks = useInvalidateTasks()
  return useMutation({
    mutationFn: (input: CreatePersonalTaskInput) => taskApi.createPersonalTask(input),
    onSuccess: invalidateTasks,
  })
}

export function useUpdateTask(id: number) {
  const invalidateTasks = useInvalidateTasks()
  return useMutation({
    mutationFn: (input: UpdateTaskInput) => taskApi.update(id, input),
    onSuccess: invalidateTasks,
  })
}

export function useChangeTaskStatus(id: number) {
  const invalidateTasks = useInvalidateTasks()
  return useMutation({
    mutationFn: (input: ChangeTaskStatusInput) => taskApi.changeStatus(id, input),
    onSuccess: invalidateTasks,
  })
}

/** Single mutation for both approve and reject — see UpdateApprovalInput. */
export function useUpdateApproval(id: number) {
  const invalidateTasks = useInvalidateTasks()
  return useMutation({
    mutationFn: (input: UpdateApprovalInput) => taskApi.updateApproval(id, input),
    onSuccess: invalidateTasks,
  })
}

export function useDeleteTask(id: number) {
  const invalidateTasks = useInvalidateTasks()
  return useMutation({
    mutationFn: () => taskApi.deleteTask(id),
    onSuccess: invalidateTasks,
  })
}
