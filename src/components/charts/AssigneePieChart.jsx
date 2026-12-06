import { useSelector } from 'react-redux'
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from 'recharts'

const COLORS = ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#9333ea', '#0891b2']

export default function AssigneePieChart() {
    const tasks = useSelector((state) => state.tasks.items)

    const counts = {}
    tasks.forEach((t) => {
        const name = t.assignee || 'Unassigned'
        counts[name] = (counts[name] || 0) + 1
    })
    const data = Object.entries(counts).map(([name, value]) => ({ name, value }))

    return (
        <div className="rounded-lg bg-white p-4 shadow-sm">
            <h2 className="mb-3 font-semibold text-gray-800">Tasks by assignee</h2>
            {data.length === 0 ? (
                <p className="text-sm text-gray-400">No tasks yet.</p>
            ) : (
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={data} dataKey="value" nameKey="name" outerRadius={80} label>
                                {data.map((entry, index) => (
                                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    )
}