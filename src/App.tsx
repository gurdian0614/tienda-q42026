import ProductoLista from "./components/ProductoLista";
import useProducto from "./hooks/useProducto"

function App() {
  const {productos, cargando, error} = useProducto();

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="mb-6 text-3xl font-bold text-slate-900">
          Productos
        </h1>

        {cargando && <p className="text-slate-500">Cargando productos...</p>}
        {error && <p className="text-red-600">Ocurrió un Error: {error}</p>}
        {!cargando && !error && <ProductoLista productos={productos} />}
      </main>
    </div>
  )
}

export default App
