import NewsCard from "./NewsCard";
import renewablesImg from "@/assets/renewables.jpg";
import oilGasImg from "@/assets/oil-gas.jpg";
import decarbImg from "@/assets/decarbonization.jpg";

const newsArticles = [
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
    title: "Major Oil Companies Announce $50B Investment in Decarbonization",
    description: "Leading energy giants commit to carbon capture and hydrogen production facilities. Industry shift signals massive transformation in traditional energy sector.",
    category: "Decarbonization",
    image: decarbImg,
    time: "4 hours ago",
    trending: true,
  },
  {
    id: 3,
    title: "Offshore Wind Projects Set New Efficiency Records",
    description: "Next-generation turbines deliver 30% more power output. Technological breakthroughs push offshore wind competitiveness against fossil fuels.",
    category: "Renewables",
    image: renewablesImg,
    time: "6 hours ago",
  },
  {
    id: 4,
    title: "OPEC+ Announces Production Strategy Shift Amid Energy Transition",
    description: "Oil producers adapt to changing global energy landscape. New framework balances supply with accelerating demand for alternative energy sources.",
    category: "Oil & Gas",
    image: oilGasImg,
    time: "8 hours ago",
  },
  {
    id: 5,
    title: "Breakthrough in Green Hydrogen Production Costs",
    description: "New electrolysis technology reduces production costs by 40%. Development could accelerate hydrogen adoption across transportation and industry sectors.",
    category: "Decarbonization",
    image: decarbImg,
    time: "10 hours ago",
    trending: true,
  },
  {
    id: 6,
    title: "Natural Gas Demand Peaks as Bridge Fuel in Energy Transition",
    description: "Analysis shows natural gas playing crucial role in grid stability. Experts debate optimal timeline for transition to fully renewable systems.",
    category: "Oil & Gas",
    image: oilGasImg,
    time: "12 hours ago",
  },
];

const NewsGrid = () => {
  return (
    <section className="container py-12 md:py-16">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Latest News & Insights</h2>
        <p className="text-muted-foreground">Stay informed with real-time updates from the energy sector</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newsArticles.map((article, index) => (
          <div 
            key={article.id} 
            className="animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <NewsCard {...article} />
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <button className="px-8 py-3 border border-border rounded-lg font-medium hover:bg-muted transition-colors">
          Load More Articles
        </button>
      </div>
    </section>
  );
};

export default NewsGrid;
