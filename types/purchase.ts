import { GetPlanInfoResponse } from "./api/plan";
import { GetPurchaseInfoResponse } from "./api/purchase";

export enum PurchaseStatus {
  NotPaid = "در انتظار تایید",
  NotApproved = "در حال بررسی",
  Paid = "فعال",
  Expired = "اتمام اشتراک",
}

export class Purchase {
  id: number;
  serviceId: number;
  userId: number;
  paymentId: number | null;
  paidAt: number | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  service: GetPlanInfoResponse;

  get status(): PurchaseStatus {
    return this.paidAt ? PurchaseStatus.Paid : PurchaseStatus.NotPaid;
  }

  get deadline(): Date {
    const now = new Date();
    
    return new Date(now.setDate(now.getDate() + 14));
  }

  constructor(data: GetPurchaseInfoResponse) {
    this.id = data.id;
    this.serviceId = data.serviceId;
    this.userId = data.userId;
    this.paymentId = data.paymentId ?? null;
    this.paidAt = data.paidAt ?? null;
    this.createdAt = new Date(data.createdAt);
    this.updatedAt = new Date(data.updatedAt);
    this.deletedAt = data.deletedAt ? new Date(data.deletedAt) : null;
    this.service = data.service;
  }

  toJSON() {
    return {
      id: this.id,
      serviceId: this.serviceId,
      userId: this.userId,
      paymentId: this.paymentId,
      paidAt: this.paidAt,
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
      deletedAt: this.deletedAt ? this.deletedAt.toISOString() : null,
      service: this.service,
      status: this.status,
      deadline: this.deadline.toISOString(),
    };
  }
}
