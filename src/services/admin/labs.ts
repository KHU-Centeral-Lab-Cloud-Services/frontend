import { USE_MOCK_DATA } from "@/constants/config";
import { LAB_PAGE_MOCK_DATA } from "@/constants/ui";
import { PaginatedResponse } from "@/types/api/pagination";
import { Lab } from "@/types/labs";
import axiosClient from "@lib/axiosClient";
import { getToken } from "@lib/auth/token";

async function authorizedConfig() {
  const token = await getToken();
  return {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  };
}

function buildMockLabs(): Lab[] {
  return LAB_PAGE_MOCK_DATA.map((item) => ({
    code: `L${item.id}`,
    name: item.name,
    manager: item.manager,
    is_deleted: item.is_deleted,
    createdAt: new Date(2021, 7, 1, 14, 25).toISOString(),
  }));
}

let mockLabs = buildMockLabs();

export interface GetLabsParams {
  page?: number;
  page_size?: number;
  code?: string;
  is_deleted?: boolean;
  name?: string;
  "experts__user__last_name"?: string;
}

export const labsService = {
  async getLabs(params: GetLabsParams = {}): Promise<PaginatedResponse<Lab>> {
    if (USE_MOCK_DATA) {
      const page = Math.max(params.page ?? 1, 1);
      const pageSize = Math.max(params.page_size ?? 10, 1);
      const code = params.code?.trim();
      const isDeleted = params.is_deleted;
      const name = params.name?.trim();
      const expertLastName = params["experts__user__last_name"]?.trim();
      const filteredLabs = mockLabs.filter((lab) => {
        const matchesCode = !code || lab.code === code;
        const matchesName = !name || lab.name.includes(name);
        const matchesExpertLastName = !expertLastName || lab.manager === expertLastName;
        const matchesIsDeleted = isDeleted !== undefined ? lab.is_deleted === isDeleted : true;
        return matchesCode && matchesName && matchesExpertLastName && matchesIsDeleted;
      });
      const start = (page - 1) * pageSize;
      const results = filteredLabs.slice(start, start + pageSize);
      const buildPageUrl = (targetPage: number) =>
        `?page=${targetPage}&page_size=${pageSize}`;

      return {
        count: filteredLabs.length,
        next: start + pageSize < filteredLabs.length ? buildPageUrl(page + 1) : null,
        previous: page > 1 ? buildPageUrl(page - 1) : null,
        results,
      };
    }

    const response = await axiosClient.get<PaginatedResponse<Lab>>("/labs", {
      ...(await authorizedConfig()),
      params,
    });
    return response.data;
  },
  async createLab(lab: Lab) {
    if (USE_MOCK_DATA) {
      const newLab: Lab = {
        ...lab,
        createdAt: new Date().toISOString(),
      };
      mockLabs = [...mockLabs, newLab];
      return newLab;
    }

    const response = await axiosClient.post<Lab>("/labs", lab, await authorizedConfig());
    return response.data;
  },
  async updateLab(lab: Lab) {
    if (USE_MOCK_DATA) {
      mockLabs = mockLabs.map((item) => (item.code === lab.code ? { ...item, ...lab } : item));
      return lab;
    }

    const response = await axiosClient.put<Lab>(`/labs/${lab.code}`, lab, await authorizedConfig());
    return response.data;
  },
  async deleteLab(code: string) {
    if (USE_MOCK_DATA) {
      mockLabs = mockLabs.map((lab) => (lab.code === code ? { ...lab, is_deleted: true } : lab));
      return { success: true };
    }

    const response = await axiosClient.delete(`/labs/${code}`, await authorizedConfig());
    return response.data;
  },
};
