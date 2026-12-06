import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { DragDropContext } from '@hello-pangea/dnd'
import Column from './Column'
import AddTaskForm from './AddTaskForm'
import TaskModal from './TaskModal'
import { STATUSES } from '../data/sampleTasks'
import { moveTask } from '../store/tasksSlice'

export default function Board() {
    const tasks = useSelector((state) => state.tasks.items)
    const dispatch = useDispatch()
    const [openTaskId, setOpenTaskId] = useState(null)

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
            <AddTaskForm />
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