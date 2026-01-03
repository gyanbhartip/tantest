import { db } from '@/db'
import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

const serverLoader = createServerFn({ method: 'GET' }).handler(() =>
    db.query.todos.findMany(),
)

export const Route = createFileRoute('/')({
    component: App,
    loader: () => serverLoader(),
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
