import { Card } from "@/components/ui/card";
import { TrendingUp, Coins, Shield, Users } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Bitcoin Rewards",
    description: "Earn Bitcoin automatically as BTC price increases and becomes the world's #1 asset"
  },
  {
    icon: Coins,
    title: "Staking Benefits",
    description: "Stake your BTCBULL tokens to maximize rewards and compound your Bitcoin earnings"
  },
  {
    icon: Shield,
    title: "Audited & Secure",
    description: "Fully audited smart contracts ensuring the security of your investment"
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Join a thriving community of Bitcoin believers and crypto enthusiasts"
  }
];

const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-bebas text-4xl md:text-6xl mb-4">
            WHY <span className="text-primary">BTC BULL TOKEN?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The first cryptocurrency that rewards holders with Bitcoin as the price soars to new heights
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,165,0,0.3)] animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="text-primary" size={24} />
                </div>
                <h3 className="font-bebas text-xl">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
