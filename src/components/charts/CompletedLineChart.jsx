import { useSelector } from 'react-redux'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts'

function lastDays(count) {
    const days = []
    for (let i = count - 1; i >= 0; i--) {
        const d = new Date()
        d.setDate(d.getDate() - i)
        days.push(d.toISOString().slice(0, 10))
    }
    return days
}

export default function CompletedLineChart() {
    const tasks = useSelector((state) => state.tasks.items)

    const data = lastDays(7).map((day) => ({
        date: day.slice(5),
        completed: tasks.filter(
            (t) => t.status === 'Done' && t.completedAt?.slice(0, 10) === day,
        ).length,
    }))

    return (
        <div className="rounded-lg bg-white p-4 shadow-sm">
            <h2 className="mb-3 font-semibold text-gray-800">
                Tasks completed (last 7 days)
            </h2>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis allowDecimals={false} />
                        <Tooltip />
                        <Line
                            type="monotone"
                            dataKey="completed"
                            stroke="#16a34a"
                            strokeWidth={2}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}