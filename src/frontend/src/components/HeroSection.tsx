import { Button } from '@/components/ui/button';
import { Shield, Zap } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-accent to-secondary">
      <div className="absolute inset-0 opacity-20">
        <img
          src="/assets/generated/hero-cheerleading.dim_1920x800.png"
          alt="Cheerleaders performing stunts"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/40 to-primary" />
      
      <div className="container relative z-10 mx-auto px-4 py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-background/10 px-4 py-2 text-sm font-semibold text-primary-foreground backdrop-blur-sm">
            <Shield className="h-4 w-4" />
            <span>Professional Palm Protection</span>
          </div>
          
          <h1 className="mb-6 text-5xl font-black tracking-tight text-primary-foreground md:text-6xl lg:text-7xl">
            Palm Pal: Protect Your Palms.
            <br />
            <span className="text-accent-bright">Elevate Your Stunts.</span>
          </h1>
          
          <p className="mb-8 text-xl font-medium text-primary-foreground/90 md:text-2xl">
            The ultimate palm guard designed for cheerleaders who demand safety, comfort, and peak performance during every stunt.
          </p>
          
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" className="group h-14 gap-2 rounded-full bg-accent-bright px-8 text-lg font-bold text-primary shadow-xl transition-all hover:scale-105 hover:shadow-2xl">
              <Zap className="h-5 w-5 transition-transform group-hover:rotate-12" />
              Get Protected Now
            </Button>
            <Button size="lg" variant="outline" className="h-14 rounded-full border-2 border-primary-foreground/30 bg-background/10 px-8 text-lg font-bold text-primary-foreground backdrop-blur-sm hover:bg-background/20">
              Learn More
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
