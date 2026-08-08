export interface Lab {
  code: string;
  name: string;
  manager?: string;
  is_deleted?: boolean;
  createdAt?: string | Date;
}
