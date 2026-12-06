import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updateTask } from '../store/tasksSlice'
import { PRIORITIES } from '../data/sampleTasks'
import { useMembers } from '../utils/useMembers'
import { sanitizeHtml } from '../utils/sanitizeHtml'
import RichTextEditor from './RichTextEditor'

export default function TaskModal({ taskId, onClose }) {
    const dispatch = useDispatch()
    const user = useSelector((state) => state.auth.user)
    const task = useSelector((state) =>
        state.tasks.items.find((t) => t.id === taskId),
    )

    const [title, setTitle] = useState(task?.title || '')
    const [description, setDescription] = useState(task?.description || '')
    const [subtaskTitle, setSubtaskTitle] = useState('')
    const [commentText, setCommentText] = useState('')
    const [saved, setSaved] = useState(false)
    const members = useMembers()

    if (!task) return null

    const save = (changes) => dispatch(updateTask({ id: task.id, ...changes }))

    const handleSaveDetails = () => {
        if (!title.trim()) return
        save({ title: title.trim(), description: sanitizeHtml(description) })
        setSaved(true)
        setTimeout(() => setSaved(false), 1500)
    }

    const addSubtask = (e) => {
        e.preventDefault()
        if (!subtaskTitle.trim()) return
        save({
            subtasks: [
                ...task.subtasks,
                { id: crypto.randomUUID(), title: subtaskTitle.trim(), isCompleted: false },
            ],
        })
        setSubtaskTitle('')
    }

    const toggleSubtask = (id) => {
        save({
            subtasks: task.subtasks.map((s) =>
                s.id === id ? { ...s, isCompleted: !s.isCompleted } : s,
            ),
        })
    }

    const deleteSubtask = (id) => {
        save({ subtasks: task.subtasks.filter((s) => s.id !== id) })
    }

    const addComment = (e) => {
        e.preventDefault()
        if (!commentText.trim()) return
        save({
            comments: [
                ...task.comments,
                {
                    id: crypto.randomUUID(),
                    content: commentText.trim(),
                    author: user?.name || 'Guest',
                    createdAt: new Date().toISOString(),
                },
            ],
        })
        setCommentText('')
    }

    const doneCount = task.subtasks.filter((s) => s.isCompleted).length

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={onClose}
        >
            <div
                className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-5 shadow-lg"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-2">
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full rounded border border-transparent px-1 text-lg font-semibold text-gray-800 hover:border-gray-300 focus:border-blue-500 focus:outline-none"
                    />
                    <button
                        onClick={onClose}
                        aria-label="Close"
                        className="text-gray-400 hover:text-gray-700"
                    >
                        ✕
                    </button>
                </div>
                <p className="mt-1 text-xs text-gray-500">Status: {task.status}</p>

                <label className="mt-4 block text-sm font-medium text-gray-700">
                    Description
                </label>
                <RichTextEditor value={task.description} onChange={setDescription} />
                <div className="mt-2 flex items-center gap-3">
                    <button
                        onClick={handleSaveDetails}
                        className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Save details
                    </button>
                    {saved && <span className="text-sm text-green-600">Saved</span>}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Priority
                        </label>
                        <select
                            value={task.priority}
                            onChange={(e) => save({ priority: e.target.value })}
                            className="mt-1 w-full rounded border border-gray-300 px-2 py-2 text-sm"
                        >
                            {PRIORITIES.map((p) => (
                                <option key={p} value={p}>
                                    {p}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">
                            Due date
                        </label>
                        <input
                            type="date"
                            value={task.dueDate || ''}
                            onChange={(e) => save({ dueDate: e.target.value || null })}
                            className="mt-1 w-full rounded border border-gray-300 px-2 py-2 text-sm"
                        />
                    </div>
                </div>

                <div className="mt-3">
                    <label className="block text-sm font-medium text-gray-700">
                        Assignee
                    </label>
                    <select
                        value={task.assignee}
                        onChange={(e) => save({ assignee: e.target.value })}
                        className="mt-1 w-full rounded border border-gray-300 px-2 py-2 text-sm"
                    >
                        {[...new Set([task.assignee, ...members, 'Unassigned'])].map(
                            (name) => (
                                <option key={name} value={name}>
                                    {name}
                                </option>
                            ),
                        )}
                    </select>
                </div>

                <h3 className="mt-5 text-sm font-medium text-gray-700">
                    Subtasks{' '}
                    <span className="text-gray-400">
                        ({doneCount}/{task.subtasks.length})
                    </span>
                </h3>
                <ul className="mt-2 space-y-1">
                    {task.subtasks.map((s) => (
                        <li key={s.id} className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={s.isCompleted}
                                    onChange={() => toggleSubtask(s.id)}
                                />
                                <span className={s.isCompleted ? 'text-gray-400 line-through' : ''}>
                                    {s.title}
                                </span>
                            </label>
                            <button
                                onClick={() => deleteSubtask(s.id)}
                                aria-label="Delete subtask"
                                className="text-gray-400 hover:text-red-600"
                            >
                                ✕
                            </button>
                        </li>
                    ))}
                </ul>
                <form onSubmit={addSubtask} className="mt-2 flex gap-2">
                    <input
                        value={subtaskTitle}
                        onChange={(e) => setSubtaskTitle(e.target.value)}
                        placeholder="Add a subtask"
                        className="flex-1 rounded border border-gray-300 px-3 py-1.5 text-sm"
                    />
                    <button
                        type="submit"
                        className="rounded bg-gray-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-900"
                    >
                        Add
                    </button>
                </form>

                <h3 className="mt-5 text-sm font-medium text-gray-700">
                    Comments ({task.comments.length})
                </h3>
                <ul className="mt-2 space-y-2">
                    {task.comments.map((c) => (
                        <li key={c.id} className="rounded bg-gray-50 p-2 text-sm">
                            <p className="text-gray-800">{c.content}</p>
                            <p className="mt-1 text-xs text-gray-400">
                                {c.author} · {new Date(c.createdAt).toLocaleString()}
                            </p>
                        </li>
                    ))}
                    {task.comments.length === 0 && (
                        <li className="text-sm text-gray-400">No comments yet.</li>
                    )}
                </ul>
                <form onSubmit={addComment} className="mt-2 flex gap-2">
                    <input
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="Write a comment"
                        className="flex-1 rounded border border-gray-300 px-3 py-1.5 text-sm"
                    />
                    <button
                        type="submit"
                        className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        Post
                    </button>
                </form>
            </div>
        </div>
    )
}