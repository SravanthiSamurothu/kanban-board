import { useSelector } from 'react-redux'

export function useMembers() {
    const user = useSelector((state) => state.auth.user)
    const workspaces = useSelector((state) => state.workspace.items)

    if (!user) return []

    const names = new Set([user.name])
    workspaces
        .filter((w) => w.members.some((m) => m.email === user.email))
        .forEach((w) => w.members.forEach((m) => names.add(m.name)))

    return [...names]
}