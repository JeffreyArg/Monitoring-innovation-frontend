export interface Locality {
  id: number;
  name: string;
  was_deleted: boolean;
  created_at?: string;
  updated_at?: string;
}
export interface CreateLocalityDto { name: string }
export interface UpdateLocalityDto { name?: string; was_deleted?: boolean }
