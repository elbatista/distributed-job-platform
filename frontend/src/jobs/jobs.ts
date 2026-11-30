export const jobStatuses = ['QUEUED', 'RUNNING', 'SUCCEEDED', 'FAILED'] as const
export type JobStatus = (typeof jobStatuses)[number]

export type Job = {
  id: string
  task: string
  status: JobStatus
}

export const statusLabels: Record<JobStatus, string> = {
  QUEUED: 'Queued',
  RUNNING: 'Running',
  SUCCEEDED: 'Succeeded',
  FAILED: 'Failed',
}

export const mockJobs: readonly Job[] = [
  { id: 'job-1042', task: 'Refresh inventory', status: 'RUNNING' },
  { id: 'job-1041', task: 'Export daily report', status: 'QUEUED' },
  { id: 'job-1040', task: 'Sync product catalog', status: 'SUCCEEDED' },
  { id: 'job-1039', task: 'Deliver webhook', status: 'FAILED' },
]
