export default function Education() {
  return (
    <section id="education" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-black text-heading md:text-4xl">
          Academic Background
        </h2>

        <div className="mx-auto mt-10 max-w-2xl space-y-6">

          <div className="rounded-2xl bg-white/70 p-8 shadow-[0_14px_35px_rgba(18,150,138,0.16)] backdrop-blur-sm transition duration-300 hover:border hover:border-primary/50">
            <p className="text-sm text-primary">
              2024 - Present
            </p>

            <h3 className="mt-2 text-2xl font-bold text-heading">
              B.Sc. in Computer Science & Engineering
            </h3>

            <p className="mt-3 text-text">
              Metropolitan University
            </p>

            <p className="mt-2 text-[#6F8F89]">
              Sylhet, Bangladesh
            </p>
          </div>

          <div className="rounded-2xl bg-white/70 p-8 shadow-[0_14px_35px_rgba(18,150,138,0.16)] backdrop-blur-sm transition duration-300 hover:border hover:border-primary/50">
            <p className="text-sm text-primary">
              2022 - 2023
            </p>

            <h3 className="mt-2 text-2xl font-bold text-heading">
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
  );
}