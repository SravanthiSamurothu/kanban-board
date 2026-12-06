import { describe, it, expect } from 'vitest'
import { isOverdue } from './isOverdue'

function dayOffset(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

describe('isOverdue', () => {
  it('is true when the due date has passed and the task is not Done', () => {
    expect(isOverdue({ dueDate: dayOffset(-2), status: 'Pending' })).toBe(true)
    expect(isOverdue({ dueDate: dayOffset(-1), status: 'Processing' })).toBe(true)
  })

  it('is false for tasks that are already Done', () => {
    expect(isOverdue({ dueDate: dayOffset(-5), status: 'Done' })).toBe(false)
  })

  it('is false when the due date is in the future', () => {
    expect(isOverdue({ dueDate: dayOffset(3), status: 'Pending' })).toBe(false)
  })

  it('is false when there is no due date', () => {
    expect(isOverdue({ dueDate: null, status: 'Pending' })).toBe(false)
  })
})
