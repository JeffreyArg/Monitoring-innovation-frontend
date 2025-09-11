export interface Vehicle {
  id: number;
  brand_id: number;
  locality_id: number;
  applicant_name: string;
  was_deleted: boolean;
  created_at?: string;
  updated_at?: string;
}
export interface CreateVehicleDto { brand_id:number; locality_id:number; applicant_name:string }
export interface UpdateVehicleDto extends Partial<CreateVehicleDto> { was_deleted?: boolean }
