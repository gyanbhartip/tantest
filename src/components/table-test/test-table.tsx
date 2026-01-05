import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import DataTable from '../data-table';
import { columns } from './columns';
import { data } from './data';

const TestTable = () => {
    const table = useReactTable({
        columns,
        data,
        getCoreRowModel: getCoreRowModel(),
    });
    return <DataTable columns={columns} table={table} />;
};

export default TestTable;
