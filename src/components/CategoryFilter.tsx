import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Zap, Droplet, Wind, Leaf } from "lucide-react";

const categories = [
  { id: "all", label: "All News", icon: Zap },
  { id: "oil-gas", label: "Oil & Gas", icon: Droplet },
  { id: "renewables", label: "Renewables", icon: Wind },
  { id: "decarbonization", label: "Decarbonization", icon: Leaf },
];

const CategoryFilter = () => {
  const [active, setActive] = useState("all");

  return (
    <div className="border-b bg-muted/30">
      <div className="container py-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Button
                key={category.id}
                variant={active === category.id ? "default" : "ghost"}
                onClick={() => setActive(category.id)}
                className="gap-2"
              >
                <Icon className="h-4 w-4" />
                {category.label}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryFilter;
