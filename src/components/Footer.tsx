import { Link } from "react-router-dom";
import { footerLinks } from "../data/footerlinks";

const Footer = () => {
  return (
    <footer className="bg-primary text-white px-6 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-4 gap-12">

        {/* LEFT - Brand */}
        <div className="flex flex-col gap-4">
          <h2 className="font-heading text-xl font-bold tracking-wide">
            Seven Line
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Elevating the foundation through architectural footwear and ethical craft.
          </p>
        </div>

        {/* FOOTWEAR */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-label uppercase tracking-widest text-gray-400">
            Footwear
          </h3>
          <ul className="flex flex-col gap-3">
            {footerLinks.footwear.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-sm text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SERVICE */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-label uppercase tracking-widest text-gray-400">
            Service
          </h3>
          <ul className="flex flex-col gap-3">
            {footerLinks.service.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-sm text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

       
        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-label uppercase tracking-widest text-gray-400">
            Company
          </h3>
          <ul className="flex flex-col gap-3">
            {footerLinks.company.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-sm text-gray-300 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-700 mt-12 pt-6">
        <p className="text-xs text-gray-500 tracking-wide">
          © 2024 Seven Line. Built for longevity.
        </p>
      </div>

    </footer>
  )
}



export default Footer