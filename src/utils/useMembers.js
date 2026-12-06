import { useSelector } from 'react-redux'

export function useMembers() {
    const user = useSelector((state) => state.auth.user)
    const workspaces = useSelector((state) => state.workspace.items)
    const activeId = useSelector((state) => state.workspace.activeId)

    if (!user) return []

    const names = new Set([user.name])
    const active = workspaces.find((w) => w.id === activeId)
    if (active) active.members.forEach((m) => names.add(m.name))

    return [...names]
}