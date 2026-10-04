import ScrollReveal from "./ScrollReveal";

const projects = [
  {
    title: "Online Bookstore Management System",
    type: "Group Project — 3 Members",
    description:
      "A web-based bookstore management system designed to manage products, users, carts, orders, and bookstore operations.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "https://github.com/Nusrat-Rahe/shop_db",
    image: "/bookstore.jpg",
  },
  {
    title: "Mood Music Player",
    type: "Group Project",
    description:
      "A Java Swing app that recommends songs based on the user’s mood and lets them open the selected track directly on YouTube.",
    technologies: ["Java", "Swing", "AWT", "YouTube API"],
    github: "https://github.com/samiha-islam/MoodMusicPlayer",
    image: "/mood-music.jpg",
  },
];

type Project = {
  title: string;
  type: string;
  description: string;
  technologies: string[];
  github: string;
  image: string;
};

export default function Projects() {
  return (
    <ScrollReveal>
      <section id="projects" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <h2 className="text-center text-2xl font-black tracking-tight text-heading sm:text-3xl md:text-4xl">
            Projects
          </h2>

          <div className="mt-10 flex justify-center">
            <div className="grid w-full max-w-[500px] gap-5 sm:max-w-[560px] md:max-w-[832px] md:grid-cols-2">

              {projects.map((project) => (
                <div
                  key={project.title}
                  className="flex flex-col overflow-hidden rounded-2xl border border-secondary bg-surface/70 card-shadow backdrop-blur-sm hover:-translate-y-1 hover:border-primary/50"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-28 w-full object-cover"
                  />

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="text-xl font-bold text-heading">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm text-primary">
                      {project.type}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-text">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-secondary bg-button px-2.5 py-1 text-xs text-primary"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-semibold text-primary hover:text-[#0C6B62] hover:underline"
                      >
                        GitHub Link
                      </a>
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </div>

        </div>
      </section>
    </ScrollReveal>
  );
}