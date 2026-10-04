import ScrollReveal from "./ScrollReveal";

export default function About() {
  return (
    <ScrollReveal>
      <section id="about" className="px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-black font-heading text-heading sm:text-3xl md:text-4xl">
            About Me
          </h2>

          <div className="mt-8 rounded-2xl bg-surface/70 p-6 border border-secondary card-shadow transition duration-300 backdrop-blur-sm hover:-translate-y-1 hover:border-primary/50">
            <p className="text-center text-sm leading-7 text-text sm:text-base">
              I am a Computer Science and Engineering student who enjoys learning
              new technologies and building practical projects. I am currently
              developing my programming and web development skills while exploring
              different areas of computer science. I believe in learning by
              building, practicing, and continuously improving.
            </p>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}