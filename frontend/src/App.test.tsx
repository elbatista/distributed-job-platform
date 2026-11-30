import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test } from 'vitest'
import App from './App'

afterEach(cleanup)

test('filters the job list by status', async () => {
  const user = userEvent.setup()
  render(<App />)

  const table = within(screen.getByRole('table', { name: 'Jobs' }))
  expect(table.getAllByRole('rowheader')).toHaveLength(4)

  await user.selectOptions(screen.getByRole('combobox', { name: 'Status' }), 'Running')

  expect(table.getByRole('cell', { name: 'Refresh inventory' })).toBeTruthy()
  expect(table.getAllByRole('rowheader')).toHaveLength(1)
  expect(screen.getByRole('status').textContent).toBe('1 job')
})
