export interface Service {
  code: string;
  name: string;
  lab: string;
  image: string;
  price: string;
  url: string;
  //todo -> should be reqired
  creatorName?: string;
  requestCount?: number;
  createdAt?: string;
  isActive?: boolean;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}