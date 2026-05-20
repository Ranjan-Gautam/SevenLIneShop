import { Link } from 'react-router-dom'
import { GiFootprint } from 'react-icons/gi'
import { GiSewingNeedle } from 'react-icons/gi'
import loginImage from '../../assets/images/Login.png';

const features = [
  {
    id: 1,
    icon: <GiFootprint size={20} />,
    title: 'Anatomical Lasts',
    description:
      'Every pair is built on our proprietary anatomical lasts, designed to mirror the natural expansion of the human foot throughout the day.',
  },
  {
    id: 2,
    icon: <GiSewingNeedle size={20} />,
    title: 'Goodyear Welted',
    description:
      'Built for a lifetime, not a season. Our Goodyear welt construction allows for infinite resoling, ensuring your investment matures with age.',
  },
]

const AboutSection = () => {
  return (
    <section className="bg-white px-6 py-16">
      <div className="max-w-7xl mx-auto flex items-center gap-16">

        <div className="relative w-100 shrink-0">

          
          <img
            src={loginImage}
            alt="Seven Line Workshop"
            className="w-full h-120 object-cover"
          />

         
          <div className="absolute bottom-6 left-6 right-12 bg-primary text-white p-6">
            <p className="font-heading text-lg italic leading-relaxed">
              "We believe in soles that carry a story long before they touch the pavement."
            </p>
          </div>

        </div>

       
        <div className="flex flex-col gap-8">

        
          <h2 className="font-heading text-4xl font-bold text-dark leading-tight">
            Anatomical & Ethical <br /> Precision
          </h2>

        
          <div className="flex flex-col gap-6">
            {features.map((feature) => (
              <div key={feature.id} className="flex flex-col gap-2">

                
                <div className="flex items-center gap-2 text-dark">
                  <span className="text-primary">{feature.icon}</span>
                  <h3 className="font-body text-sm font-semibold">
                    {feature.title}
                  </h3>
                </div>

                <p className="font-body text-sm text-muted leading-relaxed">
                  {feature.description}
                </p>

              </div>
            ))}
          </div>

          
          <Link
            to="/about"
            className="flex items-center gap-2 font-body text-sm font-semibold text-dark hover:text-primary transition-colors"
          >
            Explore Our Workshop →
          </Link>

        </div>
      </div>
    </section>
  )
}

export default AboutSection