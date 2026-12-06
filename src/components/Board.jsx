import { useSelector } from 'react-redux'
import Column from './Column'
import { STATUSES } from '../data/sampleTasks'

export default function Board() {
    const tasks = useSelector((state) => state.tasks.items)

    return (
        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">
            {STATUSES.map((status) => (
                <Column
                    key={status}
                    status={status}
                    tasks={tasks
                        .filter((t) => t.status === status)
                        .sort((a, b) => a.order - b.order)}
                />
            ))}
        </div>
    )
}