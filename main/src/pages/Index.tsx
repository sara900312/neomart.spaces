import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";
import FeaturedCategories from "@/components/FeaturedCategories";
import LatestNews from "@/components/LatestNews";
import Footer from "@/components/Footer";
import gamingHero from "@/assets/gaming-hero.jpg";
import beautyHero from "@/assets/beauty-hero.jpg";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">

        {/* Category Cards */}
        <section className="container grid sm:grid-cols-2 gap-5 pb-6">
          <CategoryCard
            title="كمبيوتر وألعاب"
            description="أحدث الأجهزة وملحقات الألعاب"
            buttonText="تسوّق الآن"
            image={gamingHero}
          />
          <CategoryCard
            title="جمال وعناية"
            description="منتجات العناية بالبشرة والمكياج"
            buttonText="تسوّق الآن"
            image={beautyHero}
          />
        </section>

        <FeaturedCategories />
        <LatestNews />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
