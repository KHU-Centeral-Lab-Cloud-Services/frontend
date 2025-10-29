export interface Plan {
  id: number;
  title: string;
  ram: string;
  cpuCore: number;
  storage: string;
  duration: string;
  price: PlanPrice;
  graphic: boolean;
}

export type PlanPrice = number;
