import { createSlice } from '@reduxjs/toolkit'

const tasksSlice = createSlice({
    name: 'tasks',
    initialState: { items: [] },
    reducers: {
        setTasks(state, action) {
            state.items = action.payload
        },
        addTask(state, action) {
            const task = action.payload
            task.order = state.items.filter(
                (t) => t.workspaceId === task.workspaceId && t.status === task.status,
            ).length
            state.items.push(task)
        },
        upsertTask(state, action) {
            const task = action.payload
            const index = state.items.findIndex((t) => t.id === task.id)
            if (index === -1) {
                state.items.push(task)
            } else {
                state.items[index] = { ...state.items[index], ...task }
            }
        },
        updateTask(state, action) {
            const index = state.items.findIndex((t) => t.id === action.payload.id)
            if (index !== -1) {
                state.items[index] = { ...state.items[index], ...action.payload }
            }
        },
        deleteTask(state, action) {
            state.items = state.items.filter((t) => t.id !== action.payload)
        },
        moveTask(state, action) {
            const { id, status, index } = action.payload
            const task = state.items.find((t) => t.id === id)
            if (!task) return

            const fromStatus = task.status
            const getColumn = (s) =>
                state.items
                    .filter(
                        (t) =>
                            t.workspaceId === task.workspaceId &&
                            t.status === s &&
                            t.id !== id,
                    )
                    .sort((a, b) => a.order - b.order)

            const destColumn = getColumn(status)
            destColumn.splice(index, 0, task)
            task.status = status
            task.completedAt = status === 'Done' ? new Date().toISOString() : null

            destColumn.forEach((t, i) => {
                t.order = i
            })
            if (fromStatus !== status) {
                getColumn(fromStatus).forEach((t, i) => {
                    t.order = i
                })
            }
        },
    },
})

export const {
    setTasks,
    addTask,
    upsertTask,
    updateTask,
    deleteTask,
    moveTask,
} = tasksSlice.actions
export default tasksSlice.reducer