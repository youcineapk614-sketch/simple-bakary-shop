import { Clock, Heart, Star } from 'lucide-react';

const features = [
  {
    icon: Star,
    title: 'Real ingredients',
    description: 'Flour, water, salt and time. Nothing else.',
  },
  { icon: Clock, title: 'Baked at 4 am', description: 'Everything on the shelf was baked today.' },
  { icon: Heart, title: 'Grandma recipes', description: 'Three generations of the same sourdough.' },
];

export const Features = () => (
  <section id="features" className="py-20">
    <div className="container">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-center">
        Why people love us
      </h2>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-lg border p-6">
            <feature.icon className="h-8 w-8 text-primary" />
            <h3 className="mt-4 text-xl font-semibold">{feature.title}</h3>
            <p className="mt-2 text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
