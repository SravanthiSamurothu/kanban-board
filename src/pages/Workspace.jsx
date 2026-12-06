import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
    createWorkspace,
    inviteMember,
    setActiveWorkspace,
} from '../store/workspaceSlice'

function WorkspaceCard({ workspace, currentUser }) {
    const dispatch = useDispatch()
    const [email, setEmail] = useState('')
    const [error, setError] = useState('')

    const me = workspace.members.find((m) => m.email === currentUser.email)
    const isAdmin = me?.role === 'Admin'

    const handleInvite = (e) => {
        e.preventDefault()
        const value = email.trim()
        if (!value) return
        const exists = workspace.members.some(
            (m) => m.email.toLowerCase() === value.toLowerCase(),
        )
        if (exists) {
            setError('This person is already a member.')
            return
        }
        dispatch(inviteMember({ workspaceId: workspace.id, email: value }))
        setEmail('')
        setError('')
    }

    return (
        <div className="rounded-lg bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-gray-800">{workspace.name}</h2>
                <Link
                    to="/board"
                    onClick={() => dispatch(setActiveWorkspace(workspace.id))}
                    className="rounded bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Open Board
                </Link>
            </div>

            <h3 className="mb-2 mt-4 text-sm font-medium text-gray-500">Members</h3>
            <ul className="space-y-1">
                {workspace.members.map((m) => (
                    <li
                        key={m.email}
                        className="flex items-center justify-between text-sm text-gray-700"
                    >
                        <span>
                            {m.name} <span className="text-gray-400">({m.email})</span>
                        </span>
                        <span
                            className={`rounded px-2 py-0.5 text-xs font-medium ${m.role === 'Admin'
                                    ? 'bg-purple-100 text-purple-700'
                                    : 'bg-gray-100 text-gray-600'
                                }`}
                        >
                            {m.role}
                        </span>
                    </li>
                ))}
            </ul>

            {isAdmin ? (
                <form onSubmit={handleInvite} className="mt-4">
                    <div className="flex flex-wrap gap-2">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Invite by email"
                            className="min-w-48 flex-1 rounded border border-gray-300 px-3 py-2 text-sm"
                        />
                        <button
                            type="submit"
                            className="rounded bg-gray-800 px-4 py-2 text-sm font-medium text-white hover:bg-gray-900"
                        >
                            Invite
                        </button>
                    </div>
                    {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
                </form>
            ) : (
                <p className="mt-4 text-sm text-gray-400">
                    Only an Admin can invite members.
                </p>
            )}
        </div>
    )
}

export default function Workspace() {
    const dispatch = useDispatch()
    const user = useSelector((state) => state.auth.user)
    const workspaces = useSelector((state) => state.workspace.items)
    const [name, setName] = useState('')

    if (!user) return null

    const myWorkspaces = workspaces.filter((w) =>
        w.members.some((m) => m.email === user.email),
    )

    const handleCreate = (e) => {
        e.preventDefault()
        if (!name.trim()) return
        dispatch(
            createWorkspace({
                id: crypto.randomUUID(),
                name: name.trim(),
                owner: { name: user.name, email: user.email },
            }),
        )
        setName('')
    }

    return (
        <div className="mx-auto max-w-2xl space-y-4 p-4">
            <h1 className="text-2xl font-bold text-gray-800">Your Workspaces</h1>

            <form
                onSubmit={handleCreate}
                className="flex flex-wrap gap-2 rounded-lg bg-white p-3 shadow-sm"
            >
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="New workspace name"
                    className="min-w-48 flex-1 rounded border border-gray-300 px-3 py-2 text-sm"
                />
                <button
                    type="submit"
                    className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Create Workspace
                </button>
            </form>

            {myWorkspaces.length === 0 && (
                <p className="text-sm text-gray-400">
                    No workspace yet. Create one above, and you become its Admin.
                </p>
            )}

            {myWorkspaces.map((w) => (
                <WorkspaceCard key={w.id} workspace={w} currentUser={user} />
            ))}
        </div>
    )
}