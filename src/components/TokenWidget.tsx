import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Wallet, Info } from "lucide-react";

const TokenWidget = () => {
  return (
    <Card className="p-6 bg-card border-2 border-primary/50 backdrop-blur-sm">
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="font-bebas text-xl mb-2">BTCBULL CLAIM NOW LIVE!</h3>
          <p className="text-sm text-muted-foreground mb-4">
            You can now claim your BTCBULL tokens. Plus, stake your tokens to earn rewards!
          </p>
        </div>

        <div className="bg-background/50 p-4 rounded-lg space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">USDT RAISED:</span>
            <span className="text-primary font-bold text-lg">$8,449,206.95</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              YOUR PURCHASED $BTCBULL
              <Info size={14} className="text-muted-foreground" />
            </span>
            <span className="font-bold">0</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              YOUR STAKEABLE $BTCBULL
              <Info size={14} className="text-muted-foreground" />
            </span>
            <span className="font-bold">0</span>
          </div>
        </div>

        <div className="space-y-3">
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold h-12 text-lg">
            <Wallet className="mr-2" size={20} />
            BUY ON UNISWAP
          </Button>
          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold h-12">
            Connect Wallet
          </Button>
          <button className="w-full text-sm text-primary hover:text-primary/80 underline">
            Don't have a wallet?
          </button>
        </div>

        <div className="text-center text-xs text-muted-foreground">
          Powered by Web3Payments
        </div>
      </div>
    </Card>
  );
};

export default TokenWidget;
