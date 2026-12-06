import { useSelector } from 'react-redux'

export function useRole() {
    const user = useSelector((state) => state.auth.user)
    const workspace = useSelector((state) =>
        state.workspace.items.find((w) => w.id === state.workspace.activeId),
    )

    if (!user || !workspace) return null
    const me = workspace.members.find((m) => m.email === user.email)
    return me ? me.role : null
}