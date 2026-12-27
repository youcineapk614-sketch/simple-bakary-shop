import { Button } from '@/components/ui/button';
import { loafPrices, pricing } from '@/data/pricing';

const loaves = ['sourdough', 'rye'] as const;

const plans = [
  { name: 'Bread box', price: 'Rs 1,500', items: ['2 loaves a week', 'Free delivery'] },
  { name: 'Family box', price: 'Rs 3,000', items: ['5 loaves a week', 'Cakes on Sunday'] },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-muted py-20">
      <div className="container">
        <h2 className="font-display text-3xl md:text-4xl font-bold">{pricing.heading}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {plans.map(({ name, price, items }) => (
            <div key={name} className="rounded-lg bg-background p-8">
              <h3 className="text-xl font-semibold">{name}</h3>
              <p className="mt-2 text-3xl font-bold text-primary">{price}</p>
              <ul className="mt-4 space-y-2">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Button className="mt-6 w-full">Order now</Button>
            </div>
          ))}
        </div>
        <p className="mt-6 text-muted-foreground">{pricing.note}</p>
        <ul className="mt-6 flex gap-6">
          {loaves.map((loaf) => (
            <li key={loaf}>{loafPrices[loaf]}</li>
          ))}
        </ul>
        <table className="mt-10 w-full">
          <tbody>
            <tr>
              <td>Delivery</td>
              <td>Every Monday</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
