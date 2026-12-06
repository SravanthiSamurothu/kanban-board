import { Droppable } from '@hello-pangea/dnd'
import TaskCard from './TaskCard'

export default function Column({ status, tasks, onOpen }) {
    return (
        <div className="rounded-lg bg-gray-100 p-3">
            <h2 className="mb-3 font-semibold text-gray-800">
                {status}
                <span className="ml-2 text-sm text-gray-500">({tasks.length})</span>
            </h2>

            <Droppable droppableId={status}>
                {(provided, snapshot) => (
                    <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className={`min-h-24 space-y-2 rounded ${snapshot.isDraggingOver ? 'bg-blue-50' : ''
                            }`}
                    >
                        {tasks.map((task, index) => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                index={index}
                                onOpen={onOpen}
                            />
                        ))}
                        {provided.placeholder}
                        {tasks.length === 0 && !snapshot.isDraggingOver && (
                            <p className="text-sm text-gray-400">No tasks</p>
                        )}
                    </div>
                )}
            </Droppable>
        </div>
    )
}