import { describe, it, expect } from 'vitest'
import reducer, {
  addTask,
  deleteTask,
  moveTask,
  updateTask,
  upsertTask,
} from './tasksSlice'

function makeTask(id, status, order, workspaceId = 'w1') {
  return {
    id,
    workspaceId,
    title: `Task ${id}`,
    description: '',
    status,
    priority: 'Medium',
    dueDate: null,
    order,
    assignee: 'Unassigned',
    completedAt: null,
    subtasks: [],
    comments: [],
  }
}

describe('tasksSlice', () => {
  it('adds a task at the end of its column', () => {
    const start = { items: [makeTask('a', 'Pending', 0)] }
    const next = reducer(start, addTask(makeTask('b', 'Pending', 0)))
    expect(next.items).toHaveLength(2)
    expect(next.items.find((t) => t.id === 'b').order).toBe(1)
  })

  it('updates a task', () => {
    const start = { items: [makeTask('a', 'Pending', 0)] }
    const next = reducer(start, updateTask({ id: 'a', title: 'New title' }))
    expect(next.items[0].title).toBe('New title')
  })

  it('deletes a task', () => {
    const start = { items: [makeTask('a', 'Pending', 0)] }
    const next = reducer(start, deleteTask('a'))
    expect(next.items).toHaveLength(0)
  })

  it('upsertTask adds a new task and updates an existing one without duplicates', () => {
    const start = { items: [makeTask('a', 'Pending', 0)] }
    const added = reducer(start, upsertTask(makeTask('b', 'Pending', 1)))
    expect(added.items).toHaveLength(2)

    const updated = reducer(added, upsertTask({ ...makeTask('b', 'Done', 0) }))
    expect(updated.items).toHaveLength(2)
    expect(updated.items.find((t) => t.id === 'b').status).toBe('Done')
  })

  it('moves a task to another column and keeps order numbers unique', () => {
    const start = {
      items: [
        makeTask('a', 'Pending', 0),
        makeTask('b', 'Pending', 1),
        makeTask('c', 'Processing', 0),
      ],
    }
    const next = reducer(start, moveTask({ id: 'a', status: 'Processing', index: 0 }))

    const processing = next.items
      .filter((t) => t.status === 'Processing')
      .sort((x, y) => x.order - y.order)
    expect(processing.map((t) => t.id)).toEqual(['a', 'c'])
    expect(processing.map((t) => t.order)).toEqual([0, 1])

    const pending = next.items.filter((t) => t.status === 'Pending')
    expect(pending.map((t) => t.order)).toEqual([0])
  })

  it('reorders inside the same column without duplicate order numbers', () => {
    const start = {
      items: [
        makeTask('a', 'Pending', 0),
        makeTask('b', 'Pending', 1),
        makeTask('c', 'Pending', 2),
      ],
    }
    const next = reducer(start, moveTask({ id: 'c', status: 'Pending', index: 0 }))
    const sorted = [...next.items].sort((x, y) => x.order - y.order)
    expect(sorted.map((t) => t.id)).toEqual(['c', 'a', 'b'])
    expect(sorted.map((t) => t.order)).toEqual([0, 1, 2])
  })

  it('sets completedAt when a task moves to Done and clears it when it leaves', () => {
    const start = { items: [makeTask('a', 'Pending', 0)] }
    const done = reducer(start, moveTask({ id: 'a', status: 'Done', index: 0 }))
    expect(done.items[0].completedAt).not.toBeNull()

    const back = reducer(done, moveTask({ id: 'a', status: 'Pending', index: 0 }))
    expect(back.items[0].completedAt).toBeNull()
  })

  it('does not mix tasks from different workspaces when moving', () => {
    const start = {
      items: [
        makeTask('a', 'Pending', 0, 'w1'),
        makeTask('x', 'Processing', 0, 'w2'),
      ],
    }
    const next = reducer(start, moveTask({ id: 'a', status: 'Processing', index: 0 }))
    expect(next.items.find((t) => t.id === 'x').order).toBe(0)
    expect(next.items.find((t) => t.id === 'a').order).toBe(0)
  })
})
