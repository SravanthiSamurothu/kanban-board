import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTask } from '../store/tasksSlice'
import { PRIORITIES } from '../data/sampleTasks'
import { useMembers } from '../utils/useMembers'

export default function AddTaskForm() {
    const dispatch = useDispatch()
    const members = useMembers()
    const activeId = useSelector((state) => state.workspace.activeId)
    const [title, setTitle] = useState('')
    const [priority, setPriority] = useState('Medium')
    const [dueDate, setDueDate] = useState('')
    const [assignee, setAssignee] = useState('Unassigned')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!title.trim() || !activeId) return

        dispatch(
            addTask({
                id: crypto.randomUUID(),
                workspaceId: activeId,
                title: title.trim(),
                description: '',
                status: 'Pending',
                priority,
                dueDate: dueDate || null,
                order: 0,
                assignee,
                completedAt: null,
                subtasks: [],
                comments: [],
            }),
        )
        setTitle('')
        setDueDate('')
        setPriority('Medium')
        setAssignee('Unassigned')
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-4 flex flex-wrap gap-2 rounded-lg bg-white p-3 shadow-sm"
        >
            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="New task title"
                className="min-w-48 flex-1 rounded border border-gray-300 px-3 py-2 text-sm"
            />
            <select
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className="rounded border border-gray-300 px-2 py-2 text-sm"
            >
                <option value="Unassigned">Unassigned</option>
                {members.map((name) => (
                    <option key={name} value={name}>
                        {name}
                    </option>
                ))}
            </select>
            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="rounded border border-gray-300 px-2 py-2 text-sm"
            >
                {PRIORITIES.map((p) => (
                    <option key={p} value={p}>
                        {p}
                    </option>
                ))}
            </select>
            <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="rounded border border-gray-300 px-2 py-2 text-sm"
            />
            <button
                type="submit"
                className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
                Add Task
            </button>
        </form>
    )
}