import TestTable from '@/components/table-test/test-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@/components/ui/empty';
import { db } from '@/db';
import { ListChecksIcon, PlusIcon } from '@phosphor-icons/react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';

const TodoTable = ({
    todos,
}: {
    todos: Array<{
        id: string;
        name: string;
        isComplete: boolean;
        createdAt: Date;
    }>;
}) => {
    return (
        <>
            {todos.length > 0 ? (
                <Empty className="border border-dashed">
                    <EmptyHeader>
                        <EmptyMedia variant={'icon'}>
                            <ListChecksIcon />
                        </EmptyMedia>
                        <EmptyTitle>No todos</EmptyTitle>
                        <EmptyDescription>
                            Add a todo to get started.
                        </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent>
                        <Button variant={'secondary'}>
                            <Link
                                to="/todos/new"
                                className="flex items-center gap-2">
                                <PlusIcon /> Add Todo
                            </Link>
                        </Button>
                    </EmptyContent>
                </Empty>
            ) : (
                <></>
            )}
        </>
    );
};

const App = () => {
    const todos = Route.useLoaderData();
    const completedCount = todos.filter(todo => todo.isComplete).length;
    const totalCount = todos.length;

    return (
        <div className="min-h-screen container space-y-8">
            <div className="flex justify-between items-center gap-4">
                <div className="space-y-2">
                    <h1 className="text-4xl font-bold">Todo List</h1>
                    {totalCount > 0 ? (
                        <Badge variant="outline">
                            {completedCount} of {totalCount} completed
                        </Badge>
                    ) : null}
                </div>
                <div className="">
                    <Button variant={'secondary'} size={'sm'}>
                        <Link
                            to="/todos/new"
                            className="flex items-center gap-2">
                            <PlusIcon /> Add Todo
                        </Link>
                    </Button>
                </div>
            </div>
            <TodoTable todos={todos} />
            <TestTable />
        </div>
    );
};

const serverLoader = createServerFn({ method: 'GET' }).handler(() =>
    db.query.todos.findMany(),
);

export const Route = createFileRoute('/')({
    component: App,
    loader: () => serverLoader(),
});
