export function isOverdue(task) {
    if (!task.dueDate || task.status === 'Done') return false
    const today = new Date().toISOString().slice(0, 10)
    return task.dueDate < today
}