import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is BTC Bull Token?",
    answer: "BTC Bull Token ($BTCBULL) is a cryptocurrency that rewards holders with Bitcoin as BTC price increases. It's designed to ride the Bitcoin bull run while providing additional value through staking and rewards."
  },
  {
    question: "How do I earn Bitcoin rewards?",
    answer: "Simply hold $BTCBULL tokens in your wallet and stake them to automatically earn Bitcoin rewards. The more tokens you hold and stake, the more Bitcoin you can earn as BTC reaches new all-time highs."
  },
  {
    question: "Is the contract audited?",
    answer: "Yes, our smart contracts have been fully audited by leading blockchain security firms. You can view our audit report in the whitepaper section."
  },
  {
    question: "What wallets are supported?",
    answer: "We support all major Web3 wallets including MetaMask, Trust Wallet, Coinbase Wallet, WalletConnect, and more. Simply connect your preferred wallet to get started."
  },
  {
    question: "When can I claim my tokens?",
    answer: "Token claiming is now live! Connect your wallet and claim your BTCBULL tokens immediately. You can also stake them right away to start earning rewards."
  },
  {
    question: "What are the tokenomics?",
    answer: "Total supply is 1 billion tokens with 40% allocated to presale, 25% to staking rewards, 20% to liquidity, 10% to marketing, and 5% to team (vested over 12 months)."
  }
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="font-bebas text-4xl md:text-6xl mb-4">
            FREQUENTLY ASKED <span className="text-primary">QUESTIONS</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Everything you need to know about BTC Bull Token
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg px-6 data-[state=open]:border-primary/50 transition-colors"
              >
                <AccordionTrigger className="font-bebas text-lg hover:no-underline hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
