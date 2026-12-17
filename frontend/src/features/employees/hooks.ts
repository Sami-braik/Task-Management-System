import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { employeeApi } from '@/api/employeeApi'
import { queryKeys } from '@/app/queryClient'
import type { CreateEmployeeInput, UpdateEmployeeInput } from '@/types/employee'

export function useEmployees() {
  return useQuery({
    queryKey: queryKeys.employees,
    queryFn: employeeApi.list,
  })
}

export function useMyDevelopers() {
  return useQuery({
    queryKey: queryKeys.myDevelopers,
    queryFn: employeeApi.getMyDevelopers,
  })
}

/** Every Team Leader must report to one of these. */
export function useManagers() {
  return useQuery({
    queryKey: queryKeys.managers,
    queryFn: employeeApi.getManagers,
  })
}

export function useEmployee(id: number) {
  return useQuery({
    queryKey: queryKeys.employee(id),
    queryFn: () => employeeApi.getById(id),
    enabled: Number.isFinite(id),
  })
}

/** Manager drill-down: every task belonging to one specific employee. */
export function useEmployeeTasks(id: number) {
  return useQuery({
    queryKey: queryKeys.employeeTasks(id),
    queryFn: () => employeeApi.getEmployeeTasks(id),
    enabled: Number.isFinite(id),
  })
}

export function useCreateEmployee() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: CreateEmployeeInput) => employeeApi.create(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['employees'] })
    },
  })
}

export function useUpdateEmployee(id: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: UpdateEmployeeInput) => employeeApi.update(id, input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['employees'] })
    },
  })
}

export function useDeactivateEmployee() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => employeeApi.deactivate(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['employees'] })
    },
  })
}
