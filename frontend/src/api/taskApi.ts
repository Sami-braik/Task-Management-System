import { axiosClient } from './axiosClient'
import type {
  AssignTaskInput,
  ChangeTaskStatusInput,
  CreatePersonalTaskInput,
  ProposeTaskInput,
  Task,
  TaskListItem,
  UpdateApprovalInput,
  UpdateTaskInput,
} from '@/types/task'

/**
 * The backend only supports `?ordering=` for sorting — no search, filter,
 * or pagination query params exist server-side (see
 * Task_management/common/ordering.py). Search/filter/pagination in this
 * app run entirely client-side against the fetched list.
 */
const ENDPOINTS = {
  myTasks: 'tasks/my/',
  teamTasks: 'team/tasks/',
  allTasks: 'tasks/',
  proposeTask: 'tasks/',
  pendingApprovals: 'tasks/pending-approvals/',
  detail: (id: number) => `tasks/${id}/`,
  status: (id: number) => `tasks/${id}/status/`,
  approval: (id: number) => `tasks/${id}/approval/`,
} as const

export const taskApi = {
  /** Developer, Team Leader, or Manager — tasks assigned to the caller. */
  async getMyTasks(ordering?: string): Promise<TaskListItem[]> {
    const { data } = await axiosClient.get<TaskListItem[]>(ENDPOINTS.myTasks, {
      params: { ordering },
    })
    return data
  },

  /** Manager only — creates a task assigned to themself, auto-approved, no review step. */
  async createPersonalTask(input: CreatePersonalTaskInput): Promise<Task> {
    const { data } = await axiosClient.post<Task>(ENDPOINTS.myTasks, input)
    return data
  },

  /** Team Leader — their Developers' tasks plus their team's pending proposals. */
  async getTeamTasks(ordering?: string): Promise<TaskListItem[]> {
    const { data } = await axiosClient.get<TaskListItem[]>(ENDPOINTS.teamTasks, {
      params: { ordering },
    })
    return data
  },

  /** Manager — every task in the company. */
  async getAllTasks(ordering?: string): Promise<TaskListItem[]> {
    const { data } = await axiosClient.get<TaskListItem[]>(ENDPOINTS.allTasks, {
      params: { ordering },
    })
    return data
  },

  /** Manager sees Team-Leader-authored proposals; Team Leader sees their own Developers'. */
  async getPendingApprovals(ordering?: string): Promise<TaskListItem[]> {
    const { data } = await axiosClient.get<TaskListItem[]>(ENDPOINTS.pendingApprovals, {
      params: { ordering },
    })
    return data
  },

  async getById(id: number): Promise<Task> {
    const { data } = await axiosClient.get<Task>(ENDPOINTS.detail(id))
    return data
  },

  /** Team Leader assigns to a Developer, or Manager assigns to a Team Leader. Auto-approved. */
  async assignTask(input: AssignTaskInput): Promise<Task> {
    const { data } = await axiosClient.post<Task>(ENDPOINTS.teamTasks, input)
    return data
  },

  /** Developer or Team Leader proposes a task with no assignee; starts PENDING. */
  async proposeTask(input: ProposeTaskInput): Promise<Task> {
    const { data } = await axiosClient.post<Task>(ENDPOINTS.proposeTask, input)
    return data
  },

  /** Manager, or the owning Team Leader. Blocked once the task is COMPLETED. */
  async update(id: number, input: UpdateTaskInput): Promise<Task> {
    const { data } = await axiosClient.patch<Task>(ENDPOINTS.detail(id), input)
    return data
  },

  async changeStatus(id: number, input: ChangeTaskStatusInput): Promise<Task> {
    const { data } = await axiosClient.patch<Task>(ENDPOINTS.status(id), input)
    return data
  },

  /** Single endpoint for both approve and reject — see UpdateApprovalInput. */
  async updateApproval(id: number, input: UpdateApprovalInput): Promise<Task> {
    const { data } = await axiosClient.patch<Task>(ENDPOINTS.approval(id), input)
    return data
  },

  /**
   * Manager, or the creator of the task (Developer/Team Leader — see
   * TaskService.delete_task). No status restriction on the backend.
   */
  async deleteTask(id: number): Promise<void> {
    await axiosClient.delete(ENDPOINTS.detail(id))
  },
}
