import { useDispatch } from 'react-redux'
import { Draggable } from '@hello-pangea/dnd'
import { deleteTask } from '../store/tasksSlice'

const PRIORITY_STYLES = {
    High: 'bg-red-100 text-red-700',
    Medium: 'bg-yellow-100 text-yellow-700',
    Low: 'bg-green-100 text-green-700',
}

export default function TaskCard({ task, index, onOpen }) {
    const dispatch = useDispatch()

    const handleDelete = (e) => {
        e.stopPropagation()
        if (window.confirm(`Delete "${task.title}"?`)) {
            dispatch(deleteTask(task.id))
        }
    }

    return (
        <Draggable draggableId={task.id} index={index}>
            {(provided, snapshot) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    onClick={() => onOpen(task.id)}
                    className={`cursor-pointer rounded bg-white p-3 shadow-sm ${snapshot.isDragging ? 'ring-2 ring-blue-400' : ''
                        }`}
                >
                    <div className="flex items-start justify-between gap-2">
                        <h3 className="break-words font-medium text-gray-800">{task.title}</h3>
                        <div className="flex items-center gap-2">
                            <span
                                className={`rounded px-2 py-0.5 text-xs font-medium ${PRIORITY_STYLES[task.priority]}`}
                            >
                                {task.priority}
                            </span>
                            <button
                                onClick={handleDelete}
                                aria-label="Delete task"
                                className="text-gray-400 hover:text-red-600"
                            >
                                ✕
                            </button>
                        </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
                        <span>{task.dueDate ? `Due: ${task.dueDate}` : 'No due date'}</span>
                        <span>{task.assignee}</span>
                    </div>
                </div>
            )}
        </Draggable>
    )
}