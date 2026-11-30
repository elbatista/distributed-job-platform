import { useState } from 'react'
import { jobStatuses, mockJobs, statusLabels } from './jobs/jobs'
import type { JobStatus } from './jobs/jobs'

function App() {
  const [status, setStatus] = useState<JobStatus | 'all'>('all')
  const jobs = mockJobs.filter((job) => status === 'all' || job.status === status)

  return (
    <main>
      <header>
        <h1>Job operations</h1>
        <p>Demo workspace using simulated jobs.</p>
      </header>

      <section aria-labelledby="jobs-heading">
        <div className="toolbar">
          <h2 id="jobs-heading">Jobs</h2>
          <label>
            Status
            <select
              value={status}
              onChange={(event) => {
                const selected = jobStatuses.find((value) => value === event.target.value)
                setStatus(selected ?? 'all')
              }}
            >
              <option value="all">All statuses</option>
              {jobStatuses.map((value) => (
                <option key={value} value={value}>{statusLabels[value]}</option>
              ))}
            </select>
          </label>
        </div>
        <p role="status" className="result-count">
          {jobs.length === 1 ? '1 job' : `${jobs.length} jobs`}
        </p>
        <table aria-labelledby="jobs-heading">
          <thead>
            <tr>
              <th scope="col">Job ID</th>
              <th scope="col">Task</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <th scope="row">{job.id}</th>
                <td>{job.task}</td>
                <td><span className="status" data-status={job.status}>{statusLabels[job.status]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}

export default App
