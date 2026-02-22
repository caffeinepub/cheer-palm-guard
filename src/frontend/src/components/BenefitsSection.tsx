import { Shield, Zap, Heart, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const benefits = [
  {
    icon: Shield,
    title: 'Maximum Protection',
    description: 'Advanced padding technology absorbs impact from shoes during stunts, keeping your palms safe and bruise-free.',
    color: 'text-chart-1'
  },
  {
    icon: Zap,
    title: 'Enhanced Performance',
    description: 'Superior grip and stability help you hold positions longer and execute stunts with confidence.',
    color: 'text-chart-2'
  },
  {
    icon: Heart,
    title: 'All-Day Comfort',
    description: 'Breathable materials and ergonomic design ensure comfort during long practice sessions and competitions.',
    color: 'text-chart-3'
  },
  {
    icon: Award,
    title: 'Competition Ready',
    description: 'Sleek, low-profile design meets competition standards while providing professional-grade protection.',
    color: 'text-chart-4'
  }
];

export default function BenefitsSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-black tracking-tight md:text-5xl">
            Why Cheerleaders Choose Palm Pal
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Engineered for athletes who refuse to compromise on safety or performance
          </p>
        </div>
        
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Card key={index} className="group border-2 transition-all hover:scale-105 hover:shadow-xl">
              <CardContent className="p-6">
                <div className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 ${benefit.color}`}>
                  <benefit.icon className="h-7 w-7" strokeWidth={2.5} />
                </div>
                <h3 className="mb-3 text-xl font-bold">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
