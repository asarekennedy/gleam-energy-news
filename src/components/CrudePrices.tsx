import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

const CrudePrices = () => {
  const prices = [
    {
      name: "WTI Crude",
      price: 78.45,
      change: 1.23,
      changePercent: 1.59,
      positive: true,
    },
    {
      name: "Brent Crude",
      price: 82.67,
      change: 0.89,
      changePercent: 1.09,
      positive: true,
    },
    {
      name: "Natural Gas",
      price: 3.12,
      change: -0.08,
      changePercent: -2.50,
      positive: false,
    },
  ];

  return (
    <section className="container py-12">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Live Energy Prices</h2>
        <p className="text-muted-foreground">Real-time commodity pricing and market indicators</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {prices.map((item) => (
          <Card key={item.name} className="hover:shadow-elegant transition-all">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">{item.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-3xl font-bold mb-1">
                    ${item.price}
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${
                    item.positive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                  }`}>
                    {item.positive ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    <span>
                      {item.positive ? "+" : ""}{item.change} ({item.positive ? "+" : ""}{item.changePercent}%)
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-xs text-muted-foreground mt-3">
                Per barrel (USD)
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default CrudePrices;
