import { useSelector } from 'react-redux'

export default function App() {
  const tasks = useSelector((state) => state.tasks.items)

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-blue-600">
        Tailwind is working
      </h1>
      <p className="mt-2 text-gray-700">
        Redux is working: {tasks.length} sample tasks loaded
      </p>
    </div>
  )
}