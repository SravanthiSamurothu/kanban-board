import { useSelector } from 'react-redux'

export default function TaskModal({ taskId, onClose }) {
    const task = useSelector((state) =>
        state.tasks.items.find((t) => t.id === taskId),
    )

    if (!task) return null

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={onClose}
        >
            <div
                className="w-full max-w-md rounded-lg bg-white p-5 shadow-lg"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between">
                    <h2 className="text-lg font-semibold text-gray-800">{task.title}</h2>
                    <button
                        onClick={onClose}
                        aria-label="Close"
                        className="text-gray-400 hover:text-gray-700"
                    >
                        ✕
                    </button>
                </div>
                <p className="mt-2 text-sm text-gray-600">
                    {task.description || 'No description'}
                </p>
                <div className="mt-3 space-y-1 text-sm text-gray-500">
                    <p>Status: {task.status}</p>
                    <p>Priority: {task.priority}</p>
                    <p>Due: {task.dueDate || 'No due date'}</p>
                    <p>Assignee: {task.assignee}</p>
                </div>
            </div>
        </div>
    )
}