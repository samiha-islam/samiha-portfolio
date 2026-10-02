import ScrollReveal from "./ScrollReveal";

export default function Education() {
  return (
    <ScrollReveal>
      <section id="education" className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-2xl font-black text-heading sm:text-3xl md:text-4xl">
            Academic Background
          </h2>

          <div className="mx-auto mt-10 max-w-2xl space-y-6">

            <div className="rounded-xl border-l-4 border-primary bg-surface/70 p-8 card-shadow backdrop-blur-sm hover:outline hover:outline-1 hover:outline-primary/50">
              <p className="text-sm text-primary">
                2024 - Present
              </p>

              <h3 className="mt-2 text-xl font-bold text-heading sm:text-2xl">
                B.Sc. in Computer Science & Engineering
              </h3>

              <p className="mt-3 text-text">
                Metropolitan University
              </p>

              <p className="mt-2 text-[#6F8F89]">
                Sylhet, Bangladesh
              </p>
            </div>
            
            <div className="rounded-xl border-l-4 border-primary bg-surface/70 p-8 card-shadow backdrop-blur-sm hover:outline hover:outline-1 hover:outline-primary/50">
              <p className="text-sm text-primary">
                2022 - 2023
              </p>

              <h3 className="mt-2 text-xl font-bold text-heading sm:text-2xl">
                Higher Secondary Certificate (HSC)
              </h3>

              <p className="mt-3 text-text">
                Govt. Madan Mohan College
              </p>

              <p className="mt-2 text-[#6F8F89]">
                Sylhet, Bangladesh
              </p>
            </div> 
            
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}