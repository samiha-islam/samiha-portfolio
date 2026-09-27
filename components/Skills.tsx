import { FaCode, FaServer, FaLaptopCode, FaTools } from "react-icons/fa";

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
    <section id="skills" className="px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center text-2xl font-black tracking-tight text-[#173B36] md:text-3xl">
          Skills & Technologies
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {skills.map(({ icon: Icon, title, items }) => (
            <div
              key={title}
              className="rounded-2xl border border-[#DCE7E5] bg-[#FFFFFF] p-5 transition hover:-translate-y-1 hover:border-[#12968A]"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DCEEE8]">
                  <Icon className="text-sm text-[#12968A]" />
                </div>

                <h3 className="text-sm font-bold uppercase tracking-wide text-[#12968A]">
                  {title}
                </h3>
              </div>

              <p className="mt-3 text-sm leading-6 text-[#456560]">
                {items}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}