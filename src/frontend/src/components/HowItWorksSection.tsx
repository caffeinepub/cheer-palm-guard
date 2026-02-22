import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Slip On',
    description: 'Easy to put on with adjustable straps for a secure fit'
  },
  {
    number: '02',
    title: 'Position',
    description: 'Padding aligns perfectly with high-impact contact zones'
  },
  {
    number: '03',
    title: 'Perform',
    description: 'Execute stunts with confidence and protection'
  }
];

export default function HowItWorksSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-black tracking-tight md:text-5xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Simple to use, powerful in protection. Palm Pal works by cushioning the exact contact points where shoes press during stunts—especially towers, the most frequently performed stunt requiring palm protection.
          </p>
        </div>
        
        <div className="mb-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="h-full border-2 transition-all hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="mb-4 text-5xl font-black text-primary/20">{step.number}</div>
                  <h3 className="mb-2 text-2xl font-bold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
              {index < steps.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden -translate-y-1/2 md:block">
                  <ArrowRight className="h-8 w-8 text-primary/30" />
                </div>
              )}
            </div>
          ))}
        </div>
        
        <Card className="overflow-hidden border-2 shadow-xl">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12">
                <h3 className="mb-4 text-3xl font-black">Protection Where It Matters</h3>
                <p className="mb-6 text-lg text-muted-foreground">
                  During pyramids, lifts, and tosses, your palms bear the weight and pressure of your flyer's shoes. Palm Pal features strategic padding that absorbs this impact, preventing bruising and discomfort.
                </p>
                <p className="text-lg text-muted-foreground">
                  The result? You can focus on perfecting your technique instead of worrying about pain.
                </p>
              </div>
              <div className="relative h-64 md:h-auto">
                <img
                  src="/assets/generated/hands-stunt-action.dim_600x400.png"
                  alt="Hands gripping during cheerleading stunt showing contact point"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
