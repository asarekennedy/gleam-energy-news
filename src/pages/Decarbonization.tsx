import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsCard from "@/components/NewsCard";
import decarbImg from "@/assets/decarbonization.jpg";

const Decarbonization = () => {
  const articles = [
    {
      id: 1,
      title: "Major Oil Companies Announce $50B Investment in Decarbonization",
      description: "Leading energy giants commit to carbon capture and hydrogen production facilities. Industry shift signals massive transformation in traditional energy sector.",
      category: "Decarbonization",
      image: decarbImg,
      time: "4 hours ago",
      trending: true,
    },
    {
      id: 2,
      title: "Breakthrough in Green Hydrogen Production Costs",
      description: "New electrolysis technology reduces production costs by 40%. Development could accelerate hydrogen adoption across transportation and industry sectors.",
      category: "Decarbonization",
      image: decarbImg,
      time: "10 hours ago",
      trending: true,
    },
    {
      id: 3,
      title: "Carbon Capture Storage Projects Double Worldwide",
      description: "CCS facilities now operational on five continents with 200MT annual capacity. Technology proves critical for industrial decarbonization.",
      category: "Decarbonization",
      image: decarbImg,
      time: "1 day ago",
    },
    {
      id: 4,
      title: "Direct Air Capture Technology Costs Fall Below $200/Ton",
      description: "Breakthrough brings negative emissions technology closer to commercial viability. Multiple startups scale operations.",
      category: "Decarbonization",
      image: decarbImg,
      time: "2 days ago",
      trending: true,
    },
    {
      id: 5,
      title: "Steel Industry Unveils Zero-Carbon Production Methods",
      description: "Hydrogen-based steel production eliminates coal dependency. Major manufacturers commit to green steel transition by 2030.",
      category: "Decarbonization",
      image: decarbImg,
      time: "4 days ago",
    },
    {
      id: 6,
      title: "Sustainable Aviation Fuel Production Triples",
      description: "Airlines secure long-term SAF supply contracts as production capacity expands. Aviation sector accelerates decarbonization efforts.",
      category: "Decarbonization",
      image: decarbImg,
      time: "6 days ago",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-secondary/20 to-secondary/5 py-16">
          <div className="container">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Decarbonization</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Carbon capture, hydrogen economy, and pathways to net-zero emissions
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

export default Decarbonization;
