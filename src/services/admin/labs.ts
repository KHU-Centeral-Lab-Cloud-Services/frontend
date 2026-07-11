import { USE_MOCK_DATA } from "@/constants/config";
import { LAB_PAGE_MOCK_DATA } from "@/constants/ui";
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
    createdAt: new Date(2021, 7, 1, 14, 25).toISOString(),
  }));
}

let mockLabs = buildMockLabs();

export const labsService = {
  async getLabs(params?: { name?: string }) {
    if (USE_MOCK_DATA) {
      if (!params?.name) {
        return [...mockLabs];
      }

      return mockLabs.filter((lab) => lab.name.includes(params.name!));
    }

    const response = await axiosClient.get<Lab[]>("/labs", {
      ...(await authorizedConfig()),
      params: params?.name ? { search: params.name } : undefined,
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
      mockLabs = mockLabs.filter((lab) => lab.code !== code);
      return { success: true };
    }

    const response = await axiosClient.delete(`/labs/${code}`, await authorizedConfig());
    return response.data;
  },
};
