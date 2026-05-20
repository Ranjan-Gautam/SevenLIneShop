import { useProductSlider } from "../../hooks/useProduct";


const ProductSection = () => {
  const { visibleProducts, handlePrev, handleNext } = useProductSlider(3)

  return (
    <section className="bg-background px-6 py-16">
      <div className="max-w-7xl mx-auto">

        {/* TOP - Label + Title + Arrows */}
        <div className="flex items-end justify-between mb-10">
          <div className="flex flex-col gap-2">
            <p className="font-label text-xs uppercase tracking-widest text-muted">
              Current Selections
            </p>
            <h2 className="font-heading text-4xl font-bold text-dark">
              Essential Footwear
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}  
              className="w-9 h-9 border border-dark flex items-center justify-center hover:bg-dark hover:text-white transition-colors"
            >
              ‹
            </button>
            <button
              onClick={handleNext}  
              className="w-9 h-9 border border-dark flex items-center justify-center hover:bg-dark hover:text-white transition-colors"
            >
              ›
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {visibleProducts.map((product) => (  
            <div key={product.id} className="flex flex-col gap-3">

              <div className="relative bg-[#f0ede6] overflow-hidden group">
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-accent text-white text-xs font-label uppercase px-2 py-1 z-10">
                    {product.badge}
                  </span>
                )}
                <img
                  src={product.description}
                  alt={product.name}
                  className="w-full h-75 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-lg font-bold text-dark">
                  {product.name}
                </h3>
                <p className="font-body text-sm text-muted">
                  {product.query}
                </p>
                <p className="font-body text-sm font-semibold text-dark">
                  ${product.price.toFixed(2)}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default ProductSection