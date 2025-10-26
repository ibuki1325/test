import { Card } from "@/components/ui/card";
import { Wallet, CreditCard, ArrowRight, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Wallet,
    title: "Connect Your Wallet",
    description: "Connect MetaMask, Trust Wallet, or any Web3 wallet to get started"
  },
  {
    icon: CreditCard,
    title: "Buy with ETH or Card",
    description: "Purchase BTCBULL tokens using ETH, USDT, or credit/debit card"
  },
  {
    icon: CheckCircle,
    title: "Claim & Stake",
    description: "Claim your tokens and stake them to start earning Bitcoin rewards"
  }
];

const HowToBuySection = () => {
  return (
    <section id="how-to-buy" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-radial opacity-30"></div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-bebas text-4xl md:text-6xl mb-4">
            HOW TO <span className="text-primary">BUY</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Get started with BTC Bull Token in just three simple steps
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative animate-fade-in" style={{ animationDelay: `${index * 0.15}s` }}>
                <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 h-full">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                        <step.icon className="text-primary" size={28} />
                      </div>
                      <span className="font-bebas text-5xl text-primary/20">{index + 1}</span>
                    </div>
                    <h3 className="font-bebas text-xl">{step.title}</h3>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </div>
                </Card>
                
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-20">
                    <ArrowRight className="text-primary" size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToBuySection;
