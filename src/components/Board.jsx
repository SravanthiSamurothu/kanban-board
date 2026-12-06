import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { DragDropContext } from '@hello-pangea/dnd'
import Column from './Column'
import AddTaskForm from './AddTaskForm'
import TaskModal from './TaskModal'
import { STATUSES } from '../data/sampleTasks'
import { moveTask } from '../store/tasksSlice'
import { useWorkspaceTasks } from '../utils/useWorkspaceTasks'
import { useRole } from '../utils/useRole'
import { useRealtime } from '../utils/useRealtime'

export default function Board() {
    const tasks = useWorkspaceTasks()
    const role = useRole()
    const activeId = useSelector((state) => state.workspace.activeId)
    const workspace = useSelector((state) =>
        state.workspace.items.find((w) => w.id === state.workspace.activeId),
    )
    const dispatch = useDispatch()
    const [openTaskId, setOpenTaskId] = useState(null)

    useRealtime(activeId)

    if (!workspace || !role) {
        return (
            <div className="mx-auto max-w-md p-6 text-center">
                <p className="text-gray-600">
                    Pick a workspace you belong to. Every workspace has its own board.
                </p>
                <Link
                    to="/workspace"
                    className="mt-3 inline-block rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Go to Workspaces
                </Link>
            </div>
        )
    }

    const handleDragEnd = (result) => {
        const { destination, source, draggableId } = result
        if (!destination) return
        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return
        }
        dispatch(
            moveTask({
                id: draggableId,
                status: destination.droppableId,
                index: destination.index,
            }),
        )
    }

    return (
        <>
            <div className="flex flex-wrap items-center gap-3 px-4 pt-4">
                <h1 className="text-xl font-bold text-gray-800">{workspace.name}</h1>
                <span
                    className={`rounded px-2 py-0.5 text-xs font-medium ${role === 'Admin'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                >
                    You are {role}
                </span>
            </div>
            <div className="mt-3">
                <AddTaskForm />
            </div>
            <DragDropContext onDragEnd={handleDragEnd}>
                <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">
                    {STATUSES.map((status) => (
                        <Column
                            key={status}
                            status={status}
                            onOpen={setOpenTaskId}
                            tasks={tasks
                                .filter((t) => t.status === status)
                                .sort((a, b) => a.order - b.order)}
                        />
                    ))}
                </div>
            </DragDropContext>

            {openTaskId && (
                <TaskModal taskId={openTaskId} onClose={() => setOpenTaskId(null)} />
            )}
        </>
    )
}