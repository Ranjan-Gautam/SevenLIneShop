import { useShop } from "../hooks/useShop";
import { useCart } from "../hooks/useCart";
import type { Category, Material } from "../data/product";

const categories: (Category | "All Styles")[] = [
  "All Styles",
  "Dress Shoes",
  "Boots",
  "Sneakers",
];
const priceRanges = ["Under $250", "$250 - $600", "$600+"];
const materials: { id: Material; color: string }[] = [
  { id: "dark-brown", color: "#3d1f0f" },
  { id: "tan", color: "#c8a96e" },
  { id: "cream", color: "#f5f0e0" },
  { id: "black", color: "#1a1a1a" },
];

const Shop = () => {
  const {
    filteredProducts,
    loading,
    selectedCategory,
    setSelectedCategory,
    selectedPrice,
    setSelectedPrice,
    selectedMaterial,
    setSelectedMaterial,
  } = useShop();

  const { addToCart } = useCart();

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="font-heading text-5xl font-bold text-dark">
          The SevenLine Footwear
        </h1>
        <p className="font-body text-sm text-muted mt-3 max-w-md leading-relaxed">
          Masterfully constructed men's footwear. From hand-burnished leather
          dress shoes to contemporary architectural sneakers, each pair is built
          for the modern journey.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16 flex gap-12">
        <div className="w-48 shrink-0 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="font-label text-xs uppercase tracking-widest text-dark font-bold">
              Category
            </p>
            {categories.map((cat) => (
              <label
                key={cat}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedCategory === cat}
                  onChange={() => setSelectedCategory(cat)}
                  className="accent-primary w-4 h-4"
                />
                <span className="font-body text-sm text-dark">{cat}</span>
              </label>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-label text-xs uppercase tracking-widest text-dark font-bold">
              Price Range
            </p>
            {priceRanges.map((price) => (
              <label
                key={price}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedPrice === price}
                  onChange={() => setSelectedPrice(price)}
                  className="accent-primary w-4 h-4"
                />
                <span className="font-body text-sm text-dark">{price}</span>
              </label>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-label text-xs uppercase tracking-widest text-dark font-bold">
              Materials
            </p>
            <div className="flex items-center gap-2">
              {materials.map((mat) => (
                <button
                  key={mat.id}
                  onClick={() =>
                    setSelectedMaterial(
                      selectedMaterial === mat.id ? null : mat.id,
                    )
                  }
                  style={{ backgroundColor: mat.color }}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    selectedMaterial === mat.id
                      ? "border-primary scale-110"
                      : "border-transparent"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <div className="w-full h-70 bg-gray-200 animate-pulse" />
                  <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4" />
                  <div className="h-3 bg-gray-200 animate-pulse rounded w-1/2" />
                  <div className="h-10 bg-gray-200 animate-pulse rounded" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col bg-white border border-gray-100"
                >
                  <div className="relative overflow-hidden group">
                    {product.badge && (
                      <span className="absolute top-3 left-3 bg-accent text-white text-xs font-label uppercase px-2 py-1 z-10">
                        {product.badge}
                      </span>
                    )}
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-70 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-70 bg-gray-100 flex items-center justify-center text-xs text-muted">
                        No image available
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading text-lg font-bold text-dark">
                        {product.name}
                      </h3>
                      <p className="font-body text-sm font-semibold text-dark">
                        ${product.price.toLocaleString()}
                      </p>
                    </div>
                    <p className="font-body text-xs text-muted leading-relaxed">
                      {product.description}
                    </p>
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full bg-primary text-white font-body text-sm py-3 mt-2 hover:opacity-90 transition-opacity"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
