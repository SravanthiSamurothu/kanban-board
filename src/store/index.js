import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from './tasksSlice'
import authReducer from './authSlice'
import workspaceReducer from './workspaceSlice'

const STORAGE_KEY = 'kanban-state'

function loadState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        return saved ? JSON.parse(saved) : undefined
    } catch {
        return undefined
    }
}

export const store = configureStore({
    reducer: {
        tasks: tasksReducer,
        auth: authReducer,
        workspace: workspaceReducer,
    },
    preloadedState: loadState(),
})

store.subscribe(() => {
    try {
        const { auth, workspace, tasks } = store.getState()
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ auth, workspace, tasks }),
        )
    } catch {
        // storage is full or blocked, so we just skip saving
    }
})