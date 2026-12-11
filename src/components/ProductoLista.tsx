import type { PropsLista } from "../types/PropsLista";
import ProductoCard from "./ProductoCard";

const ProductoLista = ({ productos } : PropsLista) => {
    return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {productos.map((producto) => (
                <ProductoCard key={producto.id} producto={producto} />
            ))}
        </div>
    );
}

export default ProductoLista;