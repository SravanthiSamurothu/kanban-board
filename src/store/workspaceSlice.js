import { createSlice } from '@reduxjs/toolkit'

const workspaceSlice = createSlice({
    name: 'workspace',
    initialState: { items: [] },
    reducers: {
        createWorkspace(state, action) {
            const { id, name, owner } = action.payload
            state.items.push({
                id,
                name,
                members: [{ name: owner.name, email: owner.email, role: 'Admin' }],
            })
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
    },
})

export const { createWorkspace, inviteMember } = workspaceSlice.actions
export default workspaceSlice.reducer