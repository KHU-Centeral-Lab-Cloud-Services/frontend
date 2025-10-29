"use client";
import React, { useState } from "react";

interface DataTableProps<T> {
    data: T[];
    columns: Record<string, string>; // { dataKey: "Column Title" }
    pageSize?: number;
    onSelect?: (key: string) => void; // optional radio button select
}

export default function DataTable<T extends { key: string }>({
    data,
    columns,
    pageSize = 7,
    onSelect,
}: DataTableProps<T>) {
    const [page, setPage] = useState(1);

    const totalPages = Math.ceil(data.length / pageSize);
    const paginatedData = data.slice((page - 1) * pageSize, page * pageSize);

    return (
        <div className="w-full border rounded-lg shadow-md overflow-hidden">
            {/* Header */}
            <table className="w-full border-collapse">
                <thead className="bg-blue-600 text-white">
                    <tr>
                        <th className="p-4">ردیف</th>
                        {Object.entries(columns).map(([key, title]) => (
                            <th key={key} className="p-4 text-center">
                                {title}
                            </th>
                        ))}
                        {onSelect && <th className="p-4">انتخاب</th>}
                    </tr>
                </thead>

                {/* Body */}
                <tbody>
                    {paginatedData.map((row, index) => (
                        <tr
                            key={row.key}
                            className={`border-b hover:bg-gray-50 transition text-center ${index % 2 ? "bg-blue-100" : ""}`}
                        >
                            <td>{index + 1}</td>
                            {Object.keys(columns).map((colKey) => (
                                <td key={colKey} className="p-4 text-center">
                                    {row[colKey as keyof T] as React.ReactNode}
                                </td>
                            ))}
                            {onSelect && (
                                <td className="p-4 text-center">
                                    <input
                                        type="radio"
                                        name="rowSelect"
                                        onChange={() => onSelect(row.key)}
                                    />
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Pagination */}
            <div className="flex justify-center gap-4 p-3 bg-gray-100">
                <button
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="px-3 py-1 border rounded disabled:opacity-50"
                >
                    {"<"}
                </button>

                {Array.from({ length: totalPages }, (_, i) => (
                    <button
                        key={i}
                        onClick={() => setPage(i + 1)}
                        className={`px-3 py-1 border rounded ${page === i + 1 ? "bg-blue-500 text-white" : ""
                            }`}
                    >
                        {i + 1}
                    </button>
                ))}

                <button
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="px-3 py-1 border rounded disabled:opacity-50"
                >
                    {">"}
                </button>
            </div>
        </div>
    );
}
