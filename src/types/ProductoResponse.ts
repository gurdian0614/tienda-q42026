import type { Producto } from "./Producto";

export interface ProductoResponse {
    products: Producto[];
    total: number;
    skip: number;
    limit: number;
};