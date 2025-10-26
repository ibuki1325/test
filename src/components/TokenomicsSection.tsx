import { Card } from "@/components/ui/card";

const tokenomics = [
  { label: "Total Supply", value: "1,000,000,000" },
  { label: "Presale", value: "40%", color: "bg-primary" },
  { label: "Staking Rewards", value: "25%", color: "bg-secondary" },
  { label: "Liquidity", value: "20%", color: "bg-accent" },
  { label: "Marketing", value: "10%", color: "bg-primary/70" },
  { label: "Team", value: "5%", color: "bg-primary/50" },
];

const TokenomicsSection = () => {
  return (
    <section id="tokenomics" className="py-20 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-bebas text-4xl md:text-6xl mb-4">
            <span className="text-primary">TOKENOMICS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Strategic token distribution designed for long-term growth and community rewards
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-card border-primary/30">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="space-y-4">
                  {tokenomics.slice(1).map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-semibold">{item.label}</span>
                        <span className="font-bebas text-lg text-primary">{item.value}</span>
                      </div>
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${item.color} transition-all duration-1000`}
                          style={{ width: item.value }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center space-y-6">
                <div className="p-6 bg-background/50 rounded-lg border border-primary/20">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Total Supply</p>
                    <p className="font-bebas text-4xl text-primary">{tokenomics[0].value}</p>
                    <p className="text-xs text-muted-foreground mt-2">$BTCBULL Tokens</p>
                  </div>
                </div>

                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>No buy/sell taxes - Maximum value for holders</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Liquidity locked for 2 years</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Team tokens vested over 12 months</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TokenomicsSection;
