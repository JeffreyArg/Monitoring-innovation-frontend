export interface Brand {
  id: number;
  name: string;
  was_deleted: boolean;
  created_at?: string;
  updated_at?: string;
}
export interface CreateBrandDto { name: string }
export interface UpdateBrandDto { name?: string; was_deleted?: boolean }
