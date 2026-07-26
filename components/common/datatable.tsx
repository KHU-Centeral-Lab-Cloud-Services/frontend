"use client";

import React, { ReactNode, useState } from "react";
import { convertToPersianNumbers } from "@/src/lib/utils";
//import Search from "@/public/icons/server/Search_duotone_line.svg";
import IconThinBack from "@/public/icons/dashboard/icon-Thin-Back.svg";
import SearchIcon from "@/public/icons/dashboard/Search.svg";
import ActiveSearchIcon from "@/public/icons/dashboard/Search_fill.svg";
import FilterIcon from "@/public/icons/dashboard/Filter_alt.svg";
import ActiveFilterIcon from "@/public/icons/dashboard/Filter_alt_fill.svg";
import { Button } from "@/components/common/button";

export type FilterOptionValue =
    | string
    | {
        label: string;
        value: string;
    };

export interface Column {
    key: string;
    label: string;
    align?: "left" | "center" | "right";
    width?: string;
    filterable?: "search" | "filter";
    filterValues?: FilterOptionValue[];
    filterQueryParam?: string;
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
    pagination?: boolean;
    pageSize?: number;
    totalItems?: number;
    currentPage?: number;
    onPageChange?: (page: number) => void;
    filters?: Record<string, string>;
    isLoading?: boolean;
    onFiltersChange?: (filters: Record<string, string>) => void;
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
    totalItems = data.length,
    currentPage = 1,
    onPageChange,
    filters = {},
    onFiltersChange,
}: DataTableProps) {
    const [openFilterKey, setOpenFilterKey] = useState<string | null>(null);
    const [draftFilterValues, setDraftFilterValues] = useState<Record<string, string>>({});

    const isMultiple = selectionMode === "multiple";
    const isSingle = selectionMode === "single";
    const hasSelection = isMultiple || isSingle;

    const totalPages = Math.ceil(totalItems / pageSize);
    const displayedData = data;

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

    const getPaginationRange = () => {
        const delta = 1;
        const range: (number | string)[] = [];

        for (let i = 1; i <= totalPages; i++) {
            if (
                i <= 2 ||
                i >= totalPages - 1 ||
                (i >= currentPage - delta && i <= currentPage + delta)
            ) {
                range.push(i);
            } else if (range[range.length - 1] !== "...") {
                range.push("...");
            }
        }
        return range;
    };

    const paginationRange = getPaginationRange();

    const getFilterParam = (column: Column) => column.filterQueryParam ?? column.key;

    const toggleFilter = (column: Column) => {
        const queryParam = getFilterParam(column);
        setDraftFilterValues((current) => ({
            ...current,
            [queryParam]: filters[queryParam] ?? "",
        }));
        setOpenFilterKey((current) => current === column.key ? null : column.key);
    };

    const applyFilter = (column: Column) => {
        const queryParam = getFilterParam(column);
        const value = (draftFilterValues[queryParam] ?? "").trim();
        const nextFilters = { ...filters };

        if (value) {
            nextFilters[queryParam] = value;
        } else {
            delete nextFilters[queryParam];
        }

        onFiltersChange?.(nextFilters);
        setOpenFilterKey(null);
    };

    const clearFilter = (column: Column) => {
        const queryParam = getFilterParam(column);
        const nextFilters = { ...filters };
        delete nextFilters[queryParam];
        setDraftFilterValues((current) => ({ ...current, [queryParam]: "" }));
        onFiltersChange?.(nextFilters);
        setOpenFilterKey(null);
    };
    const normalizeFilterOption = (option: FilterOptionValue): { label: string; value: string } =>
    typeof option === "string" ? { label: option, value: option } : option;

    return (
        <div className="w-full flex flex-col gap-4">
            <div
                className={`w-full rounded-[10px] border border-gray-100 ${
                    openFilterKey ? "overflow-visible" : "overflow-x-auto"
                }`}
            >
                <table className="w-full border-collapse text-right text-sm overflow-visible">
                    <thead className="bg-[#0b3c75] text-white overflow-visible">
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
                                    className={`relative p-4 align-middle font-semibold ${getAlignClass(col.align)}`}
                                    style={getColumnStyle(col)}
                                >
                                    <span className="inline-flex min-h-5 items-center gap-1 align-middle leading-5">
                                        {col.filterable && (
                                            <button
                                                type="button"
                                                className="flex h-5 w-5 items-center justify-center bg-transparent"
                                                aria-label={`فیلتر ${col.label}`}
                                                aria-expanded={openFilterKey === col.key}
                                                onClick={() => toggleFilter(col)}
                                            >
                                                {(() => {
                                                    const isActive = Boolean(filters[getFilterParam(col)]);
                                                    const isSearch = col.filterable === "search";
                                                    const Icon = isActive
                                                        ? isSearch
                                                            ? ActiveSearchIcon
                                                            : ActiveFilterIcon
                                                        : isSearch
                                                            ? SearchIcon
                                                            : FilterIcon;

                                                    return (
                                                        <Icon
                                                            aria-hidden
                                                            className="pointer-events-none h-5 w-5 brightness-0 invert"
                                                        />
                                                    );
                                                })()}
                                            </button>
                                        )}
                                        {col.label}
                                    </span>

                                    {col.filterable && openFilterKey === col.key && (
                                        <div className="absolute right-4 top-[calc(100%+0.25rem)] z-20 flex w-64 flex-col gap-3 rounded-xl border border-gray-200 bg-white p-3 text-right text-gray-700 shadow-lg">
                                            {col.filterable === "search" ? (
                                                <input
                                                    type="search"
                                                    value={draftFilterValues[getFilterParam(col)] ?? ""}
                                                    onChange={(event) =>
                                                        setDraftFilterValues((current) => ({
                                                            ...current,
                                                            [getFilterParam(col)]: event.target.value,
                                                        }))
                                                    }
                                                    onKeyDown={(event) => {
                                                        if (event.key === "Enter") {
                                                            applyFilter(col);
                                                        }
                                                    }}
                                                    placeholder={`جستجوی ${col.label}`}
                                                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm outline-none focus:border-primary"
                                                    autoFocus
                                                />
                                            ) : (
                                                <select
                                                    value={draftFilterValues[getFilterParam(col)] ?? ""}
                                                    onChange={(event) =>
                                                        setDraftFilterValues((current) => ({
                                                            ...current,
                                                            [getFilterParam(col)]: event.target.value,
                                                        }))
                                                    }
                                                    className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-primary"
                                                    autoFocus
                                                >
                                                    <option value="">همه</option>
                                                    {col.filterValues?.map(normalizeFilterOption).map((option) => (
                                                        <option key={option.value} value={option.value}>
                                                            {option.label}
                                                        </option>
                                                    ))}
                                                </select>
                                            )}
                                            <div className="flex justify-end gap-2">
                                                <Button type="button" variant="secondary" size="sm" onClick={() => clearFilter(col)}>
                                                    پاک کردن
                                                </Button>
                                                <Button type="button" size="sm" onClick={() => applyFilter(col)}>
                                                    اعمال
                                                </Button>
                                            </div>
                                        </div>
                                    )}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {displayedData.map((row, index) => {
                            const isRowSelected = selectedKeys.has(row.key);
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

            {pagination && totalPages > 1 && (
                <div className="flex items-center justify-start gap-1 mt-2" style={{ direction: 'rtl' }}>
                    {currentPage > 1 && <button
                        type="button"
                        onClick={() => onPageChange?.(Math.max(currentPage - 1, 1))}
                        className="p-2 text-gray-500 hover:text-[#0b3c75] transition-colors"
                    >
                       <IconThinBack aria-hidden className="transform scale-x-[-1]" />
                    </button>}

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
                                type="button"
                                key={`page-${page}`}
                                onClick={() => onPageChange?.(page as number)}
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

                    {currentPage < totalPages && <button
                        type="button"
                        onClick={() => onPageChange?.(Math.min(currentPage + 1, totalPages))}
                        className="p-2 text-gray-500 hover:text-[#0b3c75] transition-colors"
                    >
                        <IconThinBack aria-hidden />
                    </button>}
                </div>
            )}
        </div>
    );
}
