import { axiosClient } from './axiosClient'
import type {
  CreateEmployeeInput,
  Employee,
  UpdateEmployeeInput,
} from '@/types/employee'
import type { TaskListItem } from '@/types/task'

const ENDPOINTS = {
  employees: 'employees/',
  managers: 'managers/',
  create: 'auth/signup/',
  myDevelopers: 'team/developers/',
  employeeDetail: (id: number) => `employees/${id}/`,
  deactivate: (id: number) => `employees/${id}/deactivate/`,
  employeeTasks: (id: number) => `employees/${id}/tasks/`,
} as const

export const employeeApi = {
  /**
   * Manager-only. Returns every Team Leader/Developer, active or not.
   * The backend only supports `?ordering=` (no role/search/pagination
   * params), and the tables here always re-sort/filter client-side
   * anyway, so no query params are sent.
   */
  async list(): Promise<Employee[]> {
    const { data } = await axiosClient.get<Employee[]>(ENDPOINTS.employees)
    return data
  },

  async getMyDevelopers(): Promise<Employee[]> {
    const { data } = await axiosClient.get<Employee[]>(ENDPOINTS.myDevelopers)
    return data
  },

  /** Manager-only. Every Team Leader must report to one of these. */
  async getManagers(): Promise<Employee[]> {
    const { data } = await axiosClient.get<Employee[]>(ENDPOINTS.managers)
    return data
  },

  async getById(id: number): Promise<Employee> {
    const { data } = await axiosClient.get<Employee>(ENDPOINTS.employeeDetail(id))
    return data
  },

  /** Manager only — POST auth/signup/ despite the name, this is "create employee". */
  async create(input: CreateEmployeeInput): Promise<Employee> {
    const { data } = await axiosClient.post<Employee>(ENDPOINTS.create, input)
    return data
  },

  async update(id: number, input: UpdateEmployeeInput): Promise<Employee> {
    const { data } = await axiosClient.patch<Employee>(ENDPOINTS.employeeDetail(id), input)
    return data
  },

  async deactivate(id: number): Promise<Employee> {
    const { data } = await axiosClient.post<Employee>(ENDPOINTS.deactivate(id))
    return data
  },

  /** Manager drill-down: every task belonging to one specific employee. */
  async getEmployeeTasks(id: number): Promise<TaskListItem[]> {
    const { data } = await axiosClient.get<TaskListItem[]>(ENDPOINTS.employeeTasks(id))
    return data
  },
}
