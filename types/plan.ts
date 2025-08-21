export interface Plan {
  id: number;
  title: string;
  ram: string;
  cpuCore: number;
  storage: string;
  duration: string;
  price: PlanPrice;
}

export type PlanPrice = number;
