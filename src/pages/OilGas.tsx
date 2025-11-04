import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsCard from "@/components/NewsCard";
import oilGasImg from "@/assets/oil-gas.jpg";

const OilGas = () => {
  const articles = [
    {
      id: 1,
      title: "OPEC+ Announces Production Strategy Shift Amid Energy Transition",
      description: "Oil producers adapt to changing global energy landscape. New framework balances supply with accelerating demand for alternative energy sources.",
      category: "Oil & Gas",
      image: oilGasImg,
      time: "8 hours ago",
    },
    {
      id: 2,
      title: "Natural Gas Demand Peaks as Bridge Fuel in Energy Transition",
      description: "Analysis shows natural gas playing crucial role in grid stability. Experts debate optimal timeline for transition to fully renewable systems.",
      category: "Oil & Gas",
      image: oilGasImg,
      time: "12 hours ago",
    },
    {
      id: 3,
      title: "LNG Export Terminals Reach Maximum Capacity",
      description: "Global liquefied natural gas infrastructure stretched thin as European demand surges. New terminal projects announced across multiple continents.",
      category: "Oil & Gas",
      image: oilGasImg,
      time: "1 day ago",
    },
    {
      id: 4,
      title: "Deep Water Drilling Technology Advances Lower Costs",
      description: "New subsea robotics and automation reduce operational expenses by 25%. Oil majors accelerate offshore exploration programs.",
      category: "Oil & Gas",
      image: oilGasImg,
      time: "2 days ago",
    },
    {
      id: 5,
      title: "Middle East Oil Producers Diversify Revenue Streams",
      description: "Gulf nations invest heavily in non-oil sectors while maintaining production. Strategic shifts aim to future-proof economies.",
      category: "Oil & Gas",
      image: oilGasImg,
      time: "3 days ago",
    },
    {
      id: 6,
      title: "Shale Oil Production Efficiency Reaches New Heights",
      description: "U.S. producers achieve record output per well through advanced drilling techniques. Industry consolidation drives operational improvements.",
      category: "Oil & Gas",
      image: oilGasImg,
      time: "4 days ago",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-primary/20 to-primary/5 py-16">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Oil & Gas</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Latest developments in oil and gas exploration, production, and market dynamics
            </p>
          </div>
        </div>

        <section className="container py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <div 
                key={article.id} 
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <NewsCard {...article} />
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default OilGas;
