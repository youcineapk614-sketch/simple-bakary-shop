import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-bread.jpg';

const Hero = () => {
  return (
    <section className="relative bg-background py-24">
      <div className="container grid gap-12 md:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground">
             Warm bread, baked every morning
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Sourdough, croissants and cakes from our family bakery in Lahore.
          </p>
          <table className="w-full border-collapse text-left border border-border">
            <thead>
              <tr>
                <th className="px-3 py-2 font-semibold bg-muted text-muted-foreground border border-border">Column 1</th>
                <th className="px-3 py-2 font-semibold bg-muted text-muted-foreground border border-border">Column 2</th>
                <th className="px-3 py-2 font-semibold bg-muted text-muted-foreground border border-border">Column 3</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-3 py-2 border border-border"></td>
                <td className="px-3 py-2 border border-border"></td>
                <td className="px-3 py-2 border border-border"></td>
              </tr>
              <tr>
                <td className="px-3 py-2 border border-border"></td>
                <td className="px-3 py-2 border border-border"></td>
                <td className="px-3 py-2 border border-border"></td>
              </tr>
            </tbody>
          </table>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center">New heading 2</h2>
          <div className="mt-8 flex gap-4">
            <Button size="lg" asChild>
              <a href="#pricing">See our prices</a>
            </Button>
            <Button variant="outline" size="lg">
              {'Call us'}
            </Button>
          </div>
        </div>
        <img src={heroImage} alt="A basket of fresh bread" className="rounded-lg" />
      </div>
    </section>
  );
};

export default Hero;
