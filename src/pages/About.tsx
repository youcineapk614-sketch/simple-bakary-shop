import Footer from '@/components/Footer';

export default function About() {
  return (
    <main className="container py-20">
      <section id="story" className="max-w-2xl">
        <h1 className="font-display text-4xl md:text-5xl font-bold">Our story</h1>
        <p className="mt-4 text-muted-foreground">
          We started baking in a small kitchen in 2015. Today we bake every morning for the whole
          street.
        </p>
      </section>
      <Footer />
    </main>
  );
}
