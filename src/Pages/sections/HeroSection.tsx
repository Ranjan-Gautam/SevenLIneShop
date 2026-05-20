import { Link } from 'react-router-dom'
import herosection from '../../assets/images/herosection.png'

const HeroSection = () => {
  return (
    <section className="bg-background min-h-[90vh] px-6 py-16 flex items-center">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-12">

        
        <div className="flex flex-col gap-6 max-w-lg">

         
          <h1 className="font-heading text-6xl font-bold text-dark leading-tight">
            The Modern <br />
            <span className="italic text-primary">Step</span>
          </h1>

         
          <p className="font-body text-sm text-muted leading-relaxed">
            Handcrafted men's footwear designed for the architectural lifestyle. 
            Precision in every stitch, comfort in every stride.
          </p>

          
          <div className="flex items-center gap-4">

           
            <Link
              to="/shop"
              className="bg-primary text-white font-body text-sm px-6 py-3 tracking-wide hover:opacity-90 transition-opacity"
            >
              Shop Collection
            </Link>


            <Link
              to="/about"
              className="border border-primary text-primary font-body text-sm px-6 py-3 tracking-wide hover:bg-primary hover:text-white transition-colors"
            >
              Discover Craft
            </Link>

          </div>
        </div>

       
        <div className="flex-1 flex items-center justify-end">
          <img
            src={herosection}
            alt="Seven Line Hero Shoe"
            className="w-full max-w-2xl object-contain"
          />
        </div>

      </div>
    </section>
  )
}

export default HeroSection
