"use client";

import React, { ReactNode, useState } from "react";
import { convertToPersianNumbers } from "@/src/lib/utils";
import  iconThinBack from "@/public/icons/dashboard/icon-Thin-Back.svg";
import Image from "next/image";
import Search from "@/public/icons/server/Search_duotone_line.svg";

export interface Column {
    key: string;
    label: string;
    align?: "left" | "center" | "right";
    width?: string;
    filterable?: "search" | "filter" | "date";
}

export interface DataItem {
    key: string;
    [key: string]: ReactNode | string | number | undefined; 
}

interface DataTableProps {
    data: DataItem[];
    columns: Column[];
    selectionMode?: "none" | "single" | "multiple";
    selectedKeys?: Set<string>;
    onToggleSelect?: (key: string) => void;
    // New Pagination Props
    pagination?: boolean;
    pageSize?: number;
}

const getAlignClass = (align?: Column["align"]) => {
    switch (align) {
        case "left":
            return "text-left";
        case "center":
            return "text-center";
        case "right":
            return "text-right";
        default:
            return "";
    }
};

const getColumnStyle = (col: Column): React.CSSProperties | undefined =>
    col.width ? { width: col.width } : undefined;

export default function DataTable({
    data,
    columns,
    selectionMode = "none",
    selectedKeys = new Set(),
    onToggleSelect,
    pagination = false,
    pageSize = 10,
}: DataTableProps) {
    const [currentPage, setCurrentPage] = useState(1);

    const isMultiple = selectionMode === "multiple";
    const isSingle = selectionMode === "single";
    const hasSelection = isMultiple || isSingle;

    // --- Pagination Calculation Logic ---
    const totalItems = data.length;
    const totalPages = Math.ceil(totalItems / pageSize);
    
    // Slice data only if pagination is enabled
    const displayedData = pagination 
        ? data.slice((currentPage - 1) * pageSize, currentPage * pageSize)
        : data;

    const isAllSelected = displayedData.length > 0 && displayedData.every((item) => selectedKeys.has(item.key));

    const handleSelectAllToggle = () => {
        if (!onToggleSelect) return;
        
        if (isAllSelected) {
            displayedData.forEach((item) => {
                if (selectedKeys.has(item.key)) onToggleSelect(item.key);
            });
        } else {
            displayedData.forEach((item) => {
                if (!selectedKeys.has(item.key)) onToggleSelect(item.key);
            });
        }
    };

    // --- Truncated Pagination Array Builder ---
    const getPaginationRange = () => {
        const delta = 1; // Number of pages to show on either side of the current page
        const range: (number | string)[] = [];

        for (let i = 1; i <= totalPages; i++) {
            if (
                i <= 2 || // Always show first two pages
                i >= totalPages - 1 || // Always show last two pages
                (i >= currentPage - delta && i <= currentPage + delta) // Show neighbors
            ) {
                range.push(i);
            } else if (range[range.length - 1] !== "...") {
                range.push("...");
            }
        }
        return range;
    };

    const paginationRange = getPaginationRange();

    return (
        <div className="w-full flex flex-col gap-4">
            <div className="w-full overflow-x-auto rounded-[10px] border border-gray-100">
                <table className="w-full border-collapse text-right text-sm">
                    <thead className="bg-[#0b3c75] text-white">
                        <tr>
                            {hasSelection && (
                                <th className="p-4 w-12 text-center">
                                    {isMultiple && (
                                        <input
                                            type="checkbox"
                                            className="h-4 w-4 rounded-full border-gray-300 accent-blue-600 cursor-pointer"
                                            checked={isAllSelected}
                                            onChange={handleSelectAllToggle}
                                        />
                                    )}
                                </th>
                            )}
                            <th className="p-4 w-12 text-center font-semibold ">ردیف</th>
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className={`p-4 font-semibold ${getAlignClass(col.align)}`}
                                    style={getColumnStyle(col)}
                                >
                                    <div className="inline-flex items-center gap-2">
                                        {col.filterable === "search" && (
                                            <Image src={Search} alt="search" width={16} height={16} />
                                        )}
                                        <span>{col.label}</span>
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {displayedData.map((row, index) => {
                            const isRowSelected = selectedKeys.has(row.key);
                            // Adjust index based on what page we are currently viewing
                            const overallIndex = pagination 
                                ? (currentPage - 1) * pageSize + index + 1 
                                : index + 1;

                            return (
                                <tr
                                    key={row.key}
                                    className="border-b border-gray-100 odd:bg-white even:bg-slate-50/40 hover:bg-slate-50 transition-colors"
                                >
                                    {hasSelection && (
                                        <td className="p-4 text-center align-middle">
                                            <input
                                                type={isMultiple ? "checkbox" : "radio"}
                                                name={isSingle ? "datatable-radio-group" : undefined}
                                                className="h-4 w-4 rounded border-gray-300 accent-blue-600 cursor-pointer"
                                                checked={isRowSelected}
                                                onChange={() => onToggleSelect?.(row.key)}
                                            />
                                        </td>
                                    )}
                                    <td className="p-4 text-center font-semibold">{convertToPersianNumbers(overallIndex)}</td>
                                    {columns.map((col) => (
                                        <td
                                            key={col.key}
                                            className={`p-4 align-middle text-gray-700 ${getAlignClass(col.align)}`}
                                            style={getColumnStyle(col)}
                                        >
                                            {col.key === "index" ? overallIndex : row[col.key]}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            {/* --- Render Pagination Footer with Ellipses --- */}
            {pagination && totalPages > 1 && (
                <div className="flex items-center justify-start gap-1 mt-2" style={{ direction: 'rtl' }}>
                    {/* Next/Chevron Arrow (Points Left in RTL layouts) */}
                    {currentPage > 1 && <button 
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        className="p-2 text-gray-500 hover:text-[#0b3c75] transition-colors"
                    >
                       <Image src={iconThinBack} alt="icon-thin-back" className="transform scale-x-[-1]"/>
                    </button>}
                    
                    {/* Render Generated Range */}
                    {paginationRange.map((page, index) => {
                        if (page === "...") {
                            return (
                                <span key={`ellipsis-${index}`} className="w-8 h-8 flex items-center justify-center text-gray-400">
                                    ...
                                </span>
                            );
                        }

                        return (
                            <button
                                key={`page-${page}`}
                                onClick={() => setCurrentPage(page as number)}
                                className={`w-10 h-10 rounded-2xl text-rem font-medium transition-all ${
                                    currentPage === page
                                        ? "bg-[#0b3c75] text-white rounded-2xl"
                                        : "text-gray-600 hover:bg-gray-100 rounded-2xl"
                                }`}
                            >
                                {convertToPersianNumbers(page as number)}
                            </button>
                        );
                    })}

                    {/* Previous/Chevron Arrow (Points Right in RTL layouts) */}
                    {currentPage < totalPages && <button 
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        className="p-2 text-gray-500 hover:text-[#0b3c75] transition-colors"
                    >
                        <Image src={iconThinBack} alt="icon-thin-back" />
                    </button>}
                </div>
            )}
        </div>
    );
}
