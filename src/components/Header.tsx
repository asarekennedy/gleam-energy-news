import { Bell, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/seahorse-logo.png";

const Header = () => {
  const navigate = useNavigate();
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="/" className="flex items-center gap-3">
            <img src={logo} alt="Seahorse Energy" className="h-10 w-auto" />
            <span className="text-xl font-bold text-foreground">Seahorse Energy</span>
          </a>
          
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => navigate("/")} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Home
            </button>
            <button onClick={() => navigate("/oil-gas")} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Oil & Gas
            </button>
            <button onClick={() => navigate("/renewables")} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Renewables
            </button>
            <button onClick={() => navigate("/decarbonization")} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Decarbonization
            </button>
            <button onClick={() => navigate("/reports")} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Reports
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Search className="h-5 w-5" />
          </Button>
          
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-accent text-accent-foreground">
              3
            </Badge>
          </Button>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
