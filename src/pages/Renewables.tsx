import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsCard from "@/components/NewsCard";
import renewablesImg from "@/assets/renewables.jpg";

const Renewables = () => {
  const articles = [
    {
      id: 1,
      title: "Global Renewable Energy Capacity Reaches Record High in 2024",
      description: "Solar and wind installations surge worldwide as countries accelerate clean energy transitions. New data shows unprecedented growth in renewable infrastructure.",
      category: "Renewables",
      image: renewablesImg,
      time: "2 hours ago",
      trending: true,
    },
    {
      id: 2,
      title: "Offshore Wind Projects Set New Efficiency Records",
      description: "Next-generation turbines deliver 30% more power output. Technological breakthroughs push offshore wind competitiveness against fossil fuels.",
      category: "Renewables",
      image: renewablesImg,
      time: "6 hours ago",
    },
    {
      id: 3,
      title: "Solar Panel Efficiency Breaks 30% Barrier",
      description: "Breakthrough perovskite-silicon tandem cells achieve record conversion rates. Manufacturing scale-up expected within two years.",
      category: "Renewables",
      image: renewablesImg,
      time: "1 day ago",
      trending: true,
    },
    {
      id: 4,
      title: "Battery Storage Costs Drop 50% in Three Years",
      description: "Grid-scale battery systems become economically viable for mainstream deployment. Energy storage revolution accelerates renewable integration.",
      category: "Renewables",
      image: renewablesImg,
      time: "2 days ago",
    },
    {
      id: 5,
      title: "Floating Solar Farms Expand Across Asia-Pacific",
      description: "Innovative floating photovoltaic installations utilize reservoirs and coastal waters. Technology addresses land scarcity challenges.",
      category: "Renewables",
      image: renewablesImg,
      time: "3 days ago",
    },
    {
      id: 6,
      title: "Green Hydrogen Production Scales Up Globally",
      description: "Electrolyzer manufacturing capacity triples as renewable hydrogen projects multiply. Clean fuel alternative gains momentum.",
      category: "Renewables",
      image: renewablesImg,
      time: "5 days ago",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-accent/20 to-accent/5 py-16">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Renewables</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Innovations in solar, wind, and sustainable energy technologies shaping our future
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

export default Renewables;
