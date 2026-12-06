import { useSelector } from 'react-redux'
import { isOverdue } from '../utils/isOverdue'
import CompletedLineChart from '../components/charts/CompletedLineChart'
import AssigneePieChart from '../components/charts/AssigneePieChart'

function StatCard({ label, value, color }) {
    return (
        <div className="rounded-lg bg-white p-4 shadow-sm">
            <p className="text-sm text-gray-500">{label}</p>
            <p className={`mt-1 text-3xl font-bold ${color}`}>{value}</p>
        </div>
    )
}

export default function Dashboard() {
    const tasks = useSelector((state) => state.tasks.items)

    const total = tasks.length
    const completed = tasks.filter((t) => t.status === 'Done').length
    const pending = tasks.filter((t) => t.status === 'Pending').length
    const processing = tasks.filter((t) => t.status === 'Processing').length
    const overdue = tasks.filter(isOverdue).length
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

    return (
        <div className="mx-auto max-w-5xl space-y-4 p-4">
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
                <StatCard label="Total Tasks" value={total} color="text-gray-800" />
                <StatCard label="Completed" value={completed} color="text-green-600" />
                <StatCard label="Pending" value={pending} color="text-yellow-600" />
                <StatCard label="Processing" value={processing} color="text-blue-600" />
                <StatCard label="Overdue" value={overdue} color="text-red-600" />
                <StatCard label="Completion" value={`${percent}%`} color="text-purple-600" />
            </div>

            <div className="rounded-lg bg-white p-4 shadow-sm">
                <div className="mb-2 flex justify-between text-sm text-gray-600">
                    <span>Overall progress</span>
                    <span>{percent}%</span>
                </div>
                <div className="h-3 w-full rounded bg-gray-200">
                    <div
                        className="h-3 rounded bg-green-500"
                        style={{ width: `${percent}%` }}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <CompletedLineChart />
                <AssigneePieChart />
            </div>
        </div>
    )
}