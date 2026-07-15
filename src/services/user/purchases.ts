import { USE_MOCK_DATA } from "@/constants/config";
import { PaginatedResponse } from "@/types/api/pagination";
import { GetPurchaseInfoResponse } from "@/types/api/purchase";
import { Purchase } from "@/types/purchase";
import axiosClient from "@lib/axiosClient";

function buildMockPurchases(): GetPurchaseInfoResponse[] {
  const plans = [
    { id: 1, title: "پلن پایه", price: 120000 },
    { id: 2, title: "پلن حرفه‌ای", price: 250000 },
    { id: 3, title: "پلن سازمانی", price: 480000 },
  ];

  return Array.from({ length: 24 }, (_, index) => {
    const plan = plans[index % plans.length];
    const isPaid = index % 3 !== 0;

    return {
      id: index + 1,
      serviceId: plan.id,
      userId: 1,
      paymentId: isPaid ? index + 100 : null,
      paidAt: isPaid ? Date.now() : null,
      createdAt: new Date(2024, 5, 1 + (index % 28)).toISOString(),
      updatedAt: new Date(2024, 5, 1 + (index % 28)).toISOString(),
      deletedAt: null,
      service: {
        id: plan.id,
        title: plan.title,
        ram: 4,
        cpuCore: 2,
        storage: 50,
        duration: 30,
        price: plan.price,
        graphic: false,
        createdAt: new Date(2024, 0, 1).toISOString(),
        updatedAt: new Date(2024, 0, 1).toISOString(),
        deletedAt: null,
      },
    };
  });
}

let mockPurchases = buildMockPurchases();

export interface GetPurchasesParams {
  page?: number;
  page_size?: number;
}

export const purchasesService = {
  async getPurchases(params: GetPurchasesParams = {}): Promise<PaginatedResponse<Purchase>> {
    if (USE_MOCK_DATA) {
      const page = Math.max(params.page ?? 1, 1);
      const pageSize = Math.max(params.page_size ?? 10, 1);
      const purchases = mockPurchases.map((item) => new Purchase(item));
      const start = (page - 1) * pageSize;
      const results = purchases.slice(start, start + pageSize);
      const buildPageUrl = (targetPage: number) =>
        `?page=${targetPage}&page_size=${pageSize}`;

      return {
        count: purchases.length,
        next: start + pageSize < purchases.length ? buildPageUrl(page + 1) : null,
        previous: page > 1 ? buildPageUrl(page - 1) : null,
        results,
      };
    }

    const response = await axiosClient.get<PaginatedResponse<GetPurchaseInfoResponse>>("/purchase", {
      params,
    });

    return {
      ...response.data,
      results: response.data.results.map((item) => new Purchase(item)),
    };
  },
};
