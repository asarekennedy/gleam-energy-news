import { Button } from "@/components/ui/button";
import { Zap, Droplet, Wind, Leaf } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const categories = [
  { id: "all", label: "All News", icon: Zap, path: "/" },
  { id: "oil-gas", label: "Oil & Gas", icon: Droplet, path: "/oil-gas" },
  { id: "renewables", label: "Renewables", icon: Wind, path: "/renewables" },
  { id: "decarbonization", label: "Decarbonization", icon: Leaf, path: "/decarbonization" },
];

const CategoryFilter = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getActiveCategory = () => {
    const category = categories.find(cat => cat.path === location.pathname);
    return category ? category.id : "all";
  };

  return (
    <div className="border-b bg-muted/30">
      <div className="container py-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = getActiveCategory() === category.id;
            return (
              <Button
                key={category.id}
                variant={isActive ? "default" : "ghost"}
                onClick={() => navigate(category.path)}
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
