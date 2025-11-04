import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryFilter from "@/components/CategoryFilter";
import CrudePrices from "@/components/CrudePrices";
import NewsGrid from "@/components/NewsGrid";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <CategoryFilter />
        <CrudePrices />
        <NewsGrid />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
