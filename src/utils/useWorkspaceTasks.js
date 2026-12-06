import { useSelector } from 'react-redux'

export function useWorkspaceTasks() {
    const items = useSelector((state) => state.tasks.items)
    const activeId = useSelector((state) => state.workspace.activeId)
    return items.filter((t) => t.workspaceId === activeId)
}