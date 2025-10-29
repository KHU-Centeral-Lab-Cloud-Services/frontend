import { GetPlanInfoResponse } from "./plan";

export interface GetPurchaseInfoResponse {
  id: number;
  serviceId: number;
  userId: number;
  paymentId: number | null;
  paidAt: number | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  service: GetPlanInfoResponse;
}
