import { type ColumnDef } from '@tanstack/react-table';
import type { DataType } from './data';

export const columns: Array<ColumnDef<DataType>> = [
    {
        accessorKey: 'flightNumber',
        header: 'Flight Number',
        cell: ({ row }) => row.original.flightNumber,
    },
    {
        accessorKey: 'departure',
        header: 'Departure',
        cell: ({ row }) => row.original.departure,
    },
    {
        accessorKey: 'arrival',
        header: 'Arrival',
        cell: ({ row }) => row.original.arrival,
    },
    {
        accessorKey: 'departureTime',
        header: 'Departure Time',
        cell: ({ row }) => row.original.departureTime.toLocaleString(),
    },
    {
        accessorKey: 'arrivalTime',
        header: 'Arrival Time',
        cell: ({ row }) => row.original.arrivalTime.toLocaleString(),
    },
    {
        accessorKey: 'price',
        header: 'Price',
        cell: ({ row }) => row.original.price,
    },
    {
        accessorKey: 'seats',
        header: 'Seats',
        cell: ({ row }) => row.original.seats,
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => row.original.status,
    },
];
