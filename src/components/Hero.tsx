import { Button } from '@/components/ui/button';
import heroImage from '@/assets/youcine-apk-fav-icon-22c31f.jpg';
import { KeyRound } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-background py-24">
      <div className="container grid gap-12 md:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground">
            Warm bread, baked every morning
          </h1>
          <p className="mt-6 text-lg text-primary">
            Sourdough, croissants and cakes from our family bakery in Lahore.
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center">New heading 2</h2>
          <div className="grid grid-cols-1 overflow-x-auto mt-2 mb-6">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th className="px-3 py-2 font-semibold bg-muted border border-border">Name</th>
                  <th className="px-3 py-2 font-semibold bg-muted border border-border">Address</th>
                  <th className="px-3 py-2 font-semibold bg-muted border border-border">Number</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-3 py-2 border border-border">Usman</td>
                  <td className="px-3 py-2 border border-border">Taunsa</td>
                  <td className="px-3 py-2 border border-border">03020922626</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 border border-border">Ali</td>
                  <td className="px-3 py-2 border border-border">Multan</td>
                  <td className="px-3 py-2 border border-border"></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-8 flex gap-4">
            <Button size="lg" asChild>
              <a href="/about">See our prices</a>
            </Button>
            <Button variant="outline" size="lg">
              {'Call us'}
            </Button>
            <a className="flex w-fit items-center justify-center gap-2 rounded-md font-medium transition-opacity hover:opacity-80 px-7 py-3 text-base bg-primary text-primary-foreground" href="#pricing">
              <KeyRound className="h-[1.2em] w-[1.2em] shrink-0" aria-hidden="true" />
              <span>New button</span>
            </a>
          </div>
        </div>
        <img src={heroImage} alt="A basket of fresh bread" className="rounded-lg w-[86%]" />
      </div>
    </section>
  );
};

export default Hero;
