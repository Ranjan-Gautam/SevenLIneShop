import { Link } from 'react-router-dom'
import { categories } from '../../data/category';

const CategorySection = () => {
  return (
    <section className="w-full flex flex-col gap-1 bg-background">

      {/* TOP ROW - Two half images */}
      <div className="flex gap-1">
        {categories
          .filter((cat) => cat.size === 'half')
          .map((cat) => (
            <Link
              to={cat.path}
              key={cat.name}
              className="relative w-1/2 h-70 overflow-hidden group"
            >
              {/* Image */}
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-30 transition-opacity" />

              {/* Text overlay */}
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="font-heading text-2xl font-bold">
                  {cat.name}
                </h3>
                <p className="font-label text-xs tracking-widest uppercase opacity-80 mt-1">
                  {cat.subtitle}
                </p>
              </div>
            </Link>
          ))}
      </div>

      {/* BOTTOM ROW - One full width image */}
      {categories
        .filter((cat) => cat.size === 'full')
        .map((cat) => (
          <Link
            to={cat.path}
            key={cat.name}
            className="relative w-full h-70 overflow-hidden group"
          >
            {/* Image */}
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black opacity-20 group-hover:opacity-30 transition-opacity" />

            {/* Text overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <h3 className="font-heading text-3xl font-bold">
                {cat.name}
              </h3>
              <p className="font-label text-xs tracking-widest uppercase opacity-80 mt-2">
                {cat.subtitle}
              </p>
            </div>
          </Link>
        ))}

    </section>
  )
}

export default CategorySection