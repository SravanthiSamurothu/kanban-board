import { createSlice } from '@reduxjs/toolkit'

const workspaceSlice = createSlice({
    name: 'workspace',
    initialState: { items: [], activeId: null },
    reducers: {
        createWorkspace(state, action) {
            const { id, name, owner } = action.payload
            state.items.push({
                id,
                name,
                members: [{ name: owner.name, email: owner.email, role: 'Admin' }],
            })
            state.activeId = id
        },
        inviteMember(state, action) {
            const { workspaceId, email } = action.payload
            const workspace = state.items.find((w) => w.id === workspaceId)
            if (!workspace) return
            const exists = workspace.members.some(
                (m) => m.email.toLowerCase() === email.toLowerCase(),
            )
            if (exists) return
            workspace.members.push({
                name: email.split('@')[0],
                email,
                role: 'Member',
            })
        },
        setActiveWorkspace(state, action) {
            state.activeId = action.payload
        },
    },
})

export const { createWorkspace, inviteMember, setActiveWorkspace } =
    workspaceSlice.actions
export default workspaceSlice.reducer