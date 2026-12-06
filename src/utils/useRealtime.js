import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { connectSocket } from '../services/socket'
import { upsertTask, deleteTask } from '../store/tasksSlice'

export function useRealtime(workspaceId) {
    const dispatch = useDispatch()
    const token = useSelector((state) => state.auth.token)

    useEffect(() => {
        if (!workspaceId) return
        const socket = connectSocket(token)
        if (!socket) return

        socket.emit('join_workspace', workspaceId)

        const onChange = (task) => {
            if (task && task.workspaceId === workspaceId) {
                dispatch(upsertTask(task))
            }
        }
        const onDelete = (payload) => {
            const id = typeof payload === 'string' ? payload : payload?.id
            if (id) dispatch(deleteTask(id))
        }

        socket.on('task_created', onChange)
        socket.on('task_updated', onChange)
        socket.on('task_deleted', onDelete)

        return () => {
            socket.off('task_created', onChange)
            socket.off('task_updated', onChange)
            socket.off('task_deleted', onDelete)
            socket.emit('leave_workspace', workspaceId)
            socket.disconnect()
        }
    }, [workspaceId, token, dispatch])
}