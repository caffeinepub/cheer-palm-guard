import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Droplets, Grip, Layers, Ruler } from 'lucide-react';

const features = [
  {
    icon: Layers,
    title: 'Multi-Layer Padding',
    description: 'Dual-density foam absorbs shock while maintaining flexibility for natural hand movement.'
  },
  {
    icon: Grip,
    title: 'Non-Slip Grip',
    description: 'Textured surface provides superior traction for secure holds during complex stunts.'
  },
  {
    icon: Droplets,
    title: 'Moisture-Wicking',
    description: 'Advanced breathable fabric keeps hands dry and comfortable throughout your routine.'
  },
  {
    icon: Ruler,
    title: 'Perfect Fit',
    description: 'Available in S, M, L, XL with adjustable straps for a secure, customized fit.'
  }
];

export default function FeaturesSection() {
  return (
    <section className="bg-muted/30 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Badge className="mb-4 bg-primary text-primary-foreground">Product Features</Badge>
            <h2 className="mb-6 text-4xl font-black tracking-tight md:text-5xl">
              Engineered for Excellence
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Every detail of Palm Pal is designed with the needs of competitive cheerleaders in mind. From the materials to the fit, we've thought of everything.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <feature.icon className="h-6 w-6" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex items-center justify-center">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary via-accent to-secondary opacity-20 blur-2xl" />
              <Card className="relative overflow-hidden border-2 shadow-2xl">
                <CardContent className="p-0">
                  <img
                    src="/assets/generated/palm-guard-product.dim_800x800.png"
                    alt="Palm Pal product showing protective padding and design"
                    className="h-full w-full object-cover"
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
