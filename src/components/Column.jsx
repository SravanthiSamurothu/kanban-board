import TaskCard from './TaskCard'

export default function Column({ status, tasks }) {
    return (
        <div className="rounded-lg bg-gray-100 p-3">
            <h2 className="mb-3 font-semibold text-gray-800">
                {status}
                <span className="ml-2 text-sm text-gray-500">({tasks.length})</span>
            </h2>

            <div className="space-y-2">
                {tasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                ))}
                {tasks.length === 0 && (
                    <p className="text-sm text-gray-400">No tasks</p>
                )}
            </div>
        </div>
    )
}