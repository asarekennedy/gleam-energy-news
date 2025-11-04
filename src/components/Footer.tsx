import { Linkedin, Twitter, Youtube } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/seahorse-logo.png";

const Footer = () => {
  const navigate = useNavigate();
  
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Seahorse Energy" className="h-8 w-auto brightness-0 invert" />
              <span className="text-xl font-bold">Seahorse Energy</span>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Your trusted source for energy sector news, insights, and analysis.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><button onClick={() => navigate("/oil-gas")} className="hover:text-accent transition-colors">Oil & Gas</button></li>
              <li><button onClick={() => navigate("/renewables")} className="hover:text-accent transition-colors">Renewables</button></li>
              <li><button onClick={() => navigate("/decarbonization")} className="hover:text-accent transition-colors">Decarbonization</button></li>
              <li><button onClick={() => navigate("/reports")} className="hover:text-accent transition-colors">Reports</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 rounded-lg bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
          <p>© 2024 Seahorse Energy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
