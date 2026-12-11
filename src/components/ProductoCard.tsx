import type { Props } from "../types/Props";

const ProductoCard = ({ producto }: Props) => {
    return (
        <article className="felx felx-col overflow-hidden border rounded-2xl border-slate-200 bg-white shadow-sm">
            <img
                src={producto.thumbnail}
                alt={producto.title}
                className="aspect-square w-full bg-slate-100 object-contain p-4"
            />

            <div className="flex flex-1 flex-col gap-1 p-4">
                <span className="text-xs font-medium uppercase text-indigo-600">{producto.category}</span>
                <h3 className="font-semibold text-slate-800">{producto.title}</h3>
                <div className="mt-auto flex items-center justify-between pt-2">
                    <span className="text-lg font-bold">${producto.price}</span>
                    <span className="text-sm text-amber-500">★ {producto.rating}</span>
                </div>
            </div>
        </article>
    );
}

export default ProductoCard;