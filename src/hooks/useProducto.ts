import { useEffect, useState } from "react";
import axios from "axios";
import type { Producto } from "../types/Producto";
import type { ProductoResponse } from "../types/ProductoResponse";

const API_URL = "https://dummyjson.com/products?limit=20";

const useProducto = () => {
    const [productos, setProductos] = useState<Producto[]>([]);
    const [cargando, setCargando] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const obtenerProductos = async () => {
            try {
                const { data } = await axios.get<ProductoResponse>(API_URL);
                setProductos(data.products);
            } catch (error) {
                setError((error as Error).message)
            } finally {
                setCargando(false);
            }
        }

        obtenerProductos();
    }, []);

    return {
        productos,
        cargando,
        error,
    }
}

export default useProducto;