import TokenWidget from "./TokenWidget";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";

const HeroSection = () => {
  return (
    <section id="hero" className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial opacity-50"></div>
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }}></div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="relative">
              <img
                src="https://btcbulltoken.com/assets/images/webp/banner-img-mob.webp"
                alt="BTC Bull Token Hero"
                className="w-full max-w-2xl mx-auto lg:mx-0 animate-pulse-glow"
              />
            </div>
            
            <div className="space-y-4">
              <Button 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Whitepaper
              </Button>
              <h1 className="font-bebas text-5xl md:text-7xl leading-none">
                BTC BULL TOKEN: <span className="text-primary">BITCOIN'S BEST</span>{" "}
                <span className="text-secondary">CRYPTO PRESALE</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                BTC Bull Token is the unstoppable force pushing Bitcoin towards $1M+! Buy $BTCBULL 
                and earn Bitcoin as BTC becomes the No.1 asset in the world!
              </p>
            </div>
          </div>

          <div className="lg:sticky lg:top-32 animate-slide-up">
            <TokenWidget />
          </div>
        </div>

        <section className="feature-wrapper pt-5 relative">
          <img
            src="https://btcbulltoken.com/assets/images/webp/line.webp"
            alt="Eclipse"
            className="absolute inset-0 bg-blur"
          />
          <div className="container feature py-0 relative z-10">
            <div className="d-none d-lg-flex align-items-center justify-content-between" style={{ display: 'flex', justifyContent: 'center' }}>
              <img
                _ngcontent-ng-c3970814288=""
                src="https://btcbulltoken.com/assets/images/featured/cryptonews-new.svg"
                alt="featured-img"
                className="featured-img mx-3"
              />
              <img
                _ngcontent-ng-c3970814288=""
                src="https://btcbulltoken.com/assets/images/featured/newsbtc-new.svg"
                alt="featured-img"
                className="featured-img mx-3"
              />
              <div _ngcontent-ng-c3970814288="" className="title-bg">
                <img src="https://btcbulltoken.com/assets/images/svg-icons/featured-bg.svg" alt="featured-bg" />
                <h3 _ngcontent-ng-c3970814288="" className="fw-bold d-block">Featured In</h3>
              </div>
              <img
                _ngcontent-ng-c3970814288=""
                src="https://btcbulltoken.com/assets/images/featured/coinpedia-new.svg"
                alt="featured-img"
                className="featured-img mx-3"
              />
              <img
                _ngcontent-ng-c3970814288=""
                src="https://btcbulltoken.com/assets/images/featured/cryptopolitan-new.svg"
                alt="featured-img"
                className="featured-img mx-3"
              />
            </div>
            <div className="block lg:hidden feature-mob">
              <Carousel className="flex">
                <CarouselContent>
                  <CarouselItem>
                    <img
                      alt="featured-images"
                      className="img-fluid mx-auto featured-img p-1"
                      src="./assets/images/featured/cryptonews-new.svg"
                    />
                  </CarouselItem>
                  <CarouselItem>
                    <img
                      alt="featured-images"
                      className="img-fluid mx-auto featured-img p-1"
                      src="./assets/images/featured/newsbtc-new.svg"
                    />
                  </CarouselItem>
                  <CarouselItem>
                    <img
                      alt="featured-images"
                      className="img-fluid mx-auto featured-img p-1"
                      src="./assets/images/featured/coinpedia-new.svg"
                    />
                  </CarouselItem>
                  <CarouselItem>
                    <img
                      alt="featured-images"
                      className="img-fluid mx-auto featured-img p-1"
                      src="./assets/images/featured/cryptopolitan-new.svg"
                    />
                  </CarouselItem>
                </CarouselContent>
              </Carousel>
              <div className="title-bg">
                <h3 className="font-bold block">Featured In</h3>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};

export default HeroSection;
