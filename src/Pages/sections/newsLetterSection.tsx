import { useNewsletterSection } from "../../hooks/newletterSetion"

const NewsletterSection = () => {
  const { email, setEmail, subscribed, handleSubscribe } = useNewsletterSection()

  return (
    <section className="bg-white px-6 py-16">
      <div className="max-w-5xl mx-auto bg-primary rounded-lg px-16 py-16 flex flex-col items-center gap-6">

        <h2 className="font-heading text-4xl font-bold text-white text-center">
          Join the Atelier
        </h2>

        <p className="font-body text-sm text-white opacity-80 text-center max-w-md leading-relaxed">
          Be the first to access our small-batch seasonal releases and exclusive bespoke events.
        </p>

        {subscribed ? (
          <p className="font-body text-sm text-white bg-[#1f3d1f] px-8 py-4 rounded">
             Thank you for subscribing!
          </p>
        ) : (
          <div className="flex items-center w-full max-w-lg mt-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 bg-[#1f3d1f] text-white placeholder:text-white/50 font-body text-sm px-6 py-4 outline-none border border-white/20"
            />
            <button
              onClick={handleSubscribe}
              className="bg-white text-dark font-body text-sm font-semibold px-8 py-4 hover:bg-gray-100 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </div>
        )}

      </div>
    </section>
  )
}

export default NewsletterSection