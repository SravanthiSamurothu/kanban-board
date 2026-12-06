import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL

// Returns null when no server address is set, so the app still works offline.
export function connectSocket(token) {
    if (!SOCKET_URL) return null
    return io(SOCKET_URL, { auth: { token }, transports: ['websocket'] })
}