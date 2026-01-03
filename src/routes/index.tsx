import { db } from '@/db'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
    component: App,
    loader: () => {
        return db.query.todos.findMany()
    },
})

function App() {
    const todos = Route.useLoaderData()
    return (
        <div className="min-h-screen bg-linear-to-b from-slate-900 via-slate-800 to-slate-900">
            <h1>Hello</h1>
            <p>{todos.length}</p>
        </div>
    )
}
