import { FaCode, FaServer, FaLaptopCode, FaTools } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";

const skills = [
  {
    icon: FaCode,
    title: "Frontend",
    items: "HTML, CSS, JavaScript, React, Next.js",
  },
  {
    icon: FaServer,
    title: "Backend",
    items: "PHP, MySQL, Node.js, Database Design",
  },
  {
    icon: FaLaptopCode,
    title: "Programming Languages",
    items: "Python, C, Java, C++",
  },
  {
    icon: FaTools,
    title: "Tools",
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
            {skills.map(({ icon: Icon, title, items }) => (
              <div
                key={title}
                className="rounded-2xl bg-surface/70 p-5 card-shadow backdrop-blur-sm hover:-translate-y-1 hover:border hover:border-primary/50"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-footer">
                    <Icon className="text-sm text-primary" />
                  </div>

                  <h3 className="text-sm font-bold uppercase tracking-wide text-primary">
                    {title}
                  </h3>
                </div>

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