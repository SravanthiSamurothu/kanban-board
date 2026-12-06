import Board from './components/Board'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <h1 className="p-4 text-2xl font-bold text-gray-800">Kanban Board</h1>
      <Board />
    </div>
  )
}