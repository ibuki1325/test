import { Twitter, Send, MessageCircle } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={logo} alt="BTC Bull Token" className="h-12 w-12" />
              <span className="font-bebas text-2xl tracking-wide">BTC BULL</span>
            </div>
            <p className="text-sm text-muted-foreground">
              The unstoppable force pushing Bitcoin towards $1M+
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bebas text-lg">Resources</h3>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Whitepaper
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Audit Report
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Terms & Conditions
              </a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bebas text-lg">Join Our Community</h3>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a 
                href="#" 
                className="h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
              >
                <Send size={20} />
              </a>
              <a 
                href="#" 
                className="h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2025 BTC Bull Token. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
