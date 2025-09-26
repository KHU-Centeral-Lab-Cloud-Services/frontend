export interface GetPlanInfoResponse {
  id: number;
  title: string;
  ram: number;
  cpuCore: number;
  storage: number;
  duration: number;
  price: number;
  graphic: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt: null | string;
}
