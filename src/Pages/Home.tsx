import HeroSection from "./sections/HeroSection";
import CategorySection from "./sections/CategorySection";
import ProductSection from "./sections/ProductSection";
import AboutSection from "./sections/AboutSection";
import NewsletterSection from "./sections/newsLetterSection";



export function Home(){
    return(
        <div>
            <main>
                <HeroSection/>
                <CategorySection/>
                <ProductSection/>
                <AboutSection/>
                <NewsletterSection/>
            </main>
        </div>
    )
}

