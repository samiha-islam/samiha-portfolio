import ScrollReveal from "./ScrollReveal";

const skills = [
  {
    title: "Frontend",
    items: "HTML, CSS, JavaScript, React, Next.js",
  },
  {
    title: "Backend & Database",
    items: "PHP, MySQL, Node.js, Database Design",
  },
  {
    title: "Programming & Data",
    items: "Python, C, Java, C++, Numpy, Pandas",
  },
  {
    title: "Tools & Platforms",
    items: "GitHub, VS Code, Google Colab, Kaggle, Vercel",
  },
];

export default function Skills() {
  return (
    <ScrollReveal>
      <section id="skills" className="px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-black tracking-tight text-heading sm:text-3xl md:text-4xl">
            Skills & Technologies
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {skills.map(({ title, items }) => (
              <div
                key={title}
                className="rounded-2xl border border-secondary bg-surface/70 p-5 card-shadow backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-primary/50"
              >
                <h3 className="text-sm font-bold uppercase tracking-wide text-primary">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-text">
                  {items}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}