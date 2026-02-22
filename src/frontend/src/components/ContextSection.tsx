import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, TrendingUp } from 'lucide-react';

const useCases = [
  { text: 'Towers', isHighlighted: true },
  { text: 'Pyramid building and dismounts', isHighlighted: false },
  { text: 'Basket tosses and catches', isHighlighted: false },
  { text: 'Extended stunts and holds', isHighlighted: false },
  { text: 'Partner stunts and lifts', isHighlighted: false },
  { text: 'Competition routines', isHighlighted: false },
  { text: 'Daily practice sessions', isHighlighted: false }
];

export default function ContextSection() {
  return (
    <section className="bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary via-accent to-secondary opacity-10 blur-2xl" />
            <Card className="relative overflow-hidden border-2 shadow-2xl">
              <CardContent className="p-0">
                <img
                  src="/assets/generated/hands-stunt-action.dim_600x400.png"
                  alt="Cheerleader hands during stunt showing palm contact point"
                  className="h-full w-full object-cover"
                />
              </CardContent>
            </Card>
          </div>
          
          <div className="flex flex-col justify-center">
            <h2 className="mb-6 text-4xl font-black tracking-tight md:text-5xl">
              Built for Every Stunt
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Whether you're a base, back spot, or front spot, Palm Pal provides the protection you need for every position and every stunt in your routine.
            </p>
            
            <div className="mb-6 rounded-2xl border-2 border-primary bg-primary/10 p-6">
              <div className="mb-3 flex items-center gap-2">
                <TrendingUp className="h-6 w-6 text-primary" strokeWidth={2.5} />
                <h3 className="text-xl font-black text-primary">Most Common Stunt</h3>
              </div>
              <p className="text-lg font-semibold">
                <span className="text-2xl font-black text-primary">Towers</span> are performed more frequently than any other stunt, making palm protection absolutely critical. Palm Pal is specifically designed to handle the repetitive impact from this essential cheerleading move.
              </p>
            </div>
            
            <div className="grid gap-4 sm:grid-cols-2">
              {useCases.map((useCase, index) => (
                <div key={index} className={`flex items-start gap-3 ${useCase.isHighlighted ? 'rounded-lg bg-primary/5 p-2 -ml-2' : ''}`}>
                  <CheckCircle2 className={`mt-0.5 h-6 w-6 shrink-0 ${useCase.isHighlighted ? 'text-primary' : 'text-primary'}`} strokeWidth={2.5} />
                  <span className={`${useCase.isHighlighted ? 'font-black text-primary text-lg' : 'font-semibold'}`}>
                    {useCase.text}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 rounded-2xl border-2 border-primary/20 bg-primary/5 p-6">
              <p className="text-lg font-semibold">
                "Palm Pal has completely changed how I approach stunts. No more bruising, no more hesitation. Just confidence and performance."
              </p>
              <p className="mt-2 text-sm font-bold text-primary">— Sarah M., Competitive Cheerleader</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
