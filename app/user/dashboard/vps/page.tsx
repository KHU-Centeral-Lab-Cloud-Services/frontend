"use client";

import DataTable from "@/components/common/datatable";
import { useToast } from "@/components/common/toast";
import { CURRENCY_TEXT, MY_VPS_PAGE_DATA_TABLE_COLUMNS, TOAST_MESSAGES } from "@/constants/ui";
import { purchasesService } from "@services/user/purchases";
import { Purchase, PurchaseStatus } from "@/types/purchase";
import { ApiErrorResponse } from "@/types/api/error";
import { AxiosError } from "axios";
import { useCallback, useEffect, useState } from "react";

const VPS_PAGE_SIZE = 7;

function getErrorMessage(error: unknown) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    const message = axiosError.response?.data?.message;

    if (Array.isArray(message)) {
        return message[0];
    }

    return (
        message ||
        axiosError.response?.data?.error ||
        TOAST_MESSAGES.FAILED_REQUEST_DEFAULT_MESSAGE
    );
}

export default function MyVPSPage() {
    const { showToast } = useToast();
    const [purchases, setPurchases] = useState<Purchase[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPurchases, setTotalPurchases] = useState(0);

    const fetchPurchases = useCallback(async () => {
        setIsLoading(true);
        try {
            const data = await purchasesService.getPurchases({
                page: currentPage,
                page_size: VPS_PAGE_SIZE,
            });
            setPurchases(data.results);
            setTotalPurchases(data.count);
        } catch (error) {
            showToast(getErrorMessage(error), "error");
        } finally {
            setIsLoading(false);
        }
    }, [currentPage, showToast]);

    useEffect(() => {
        fetchPurchases();
    }, [fetchPurchases]);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    return (
        <>
            {isLoading ? (
                <p className="text-center text-gray-500">در حال بارگذاری...</p>
            ) : (
                <DataTable
                    columns={MY_VPS_PAGE_DATA_TABLE_COLUMNS}
                    data={purchases.map((purchase) => ({
                        key: purchase.id.toString(),
                        id: purchase.service.id,
                        price: purchase.service.price.toLocaleString("fa-IR") + "  " + CURRENCY_TEXT,
                        deadline: "-",
                        status:
                            purchase.status === PurchaseStatus.NotPaid ? (
                                <span className="text-yellow-500">{purchase.status}</span>
                            ) : (
                                <span className="text-red-400">{purchase.status}</span>
                            ),
                    }))}
                    pagination={true}
                    pageSize={VPS_PAGE_SIZE}
                    totalItems={totalPurchases}
                    currentPage={currentPage}
                    onPageChange={handlePageChange}
                />
            )}
        </>
    );
}
