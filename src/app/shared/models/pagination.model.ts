export interface Pagination { page:number; size:number; total:number }
export interface ListResponse<T> { items: T[]; pagination: Pagination }
