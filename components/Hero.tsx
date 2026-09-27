export default function Hero() {
  return (
    <section
      id="home"
      className="flex items-center justify-center bg-[#F5FBFA] px-4 py-24 sm:px-6"
    >
      <div className="text-center">

        <p className="mb-4 text-xs font-semibold uppercase text-[#12968A] sm:text-base md:text-xl">
          Hello, I'm
        </p>

        <h1 className="text-3xl font-black text-[#173B36] sm:text-4xl md:text-6xl">
          Samiha Islam
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-[#456560] sm:text-base md:text-xl">
          An aspiring AI and machine learning enthusiast with a growing
          interest in research and practical problem solving.
        </p>

        <img
          src="/profile.jpg"
          alt="Samiha Islam"
          className="mx-auto mt-10 h-56 w-56 rounded-full border-4 border-[#DCE7E5] object-cover scale-110 sm:h-64 sm:w-64 md:h-72 md:w-72"
        />

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <a
            href="#projects"
            className="rounded-lg border border-[#12968A] bg-[#EAF3F1] px-6 py-2.5 text-sm font-semibold text-[#12968A] transition hover:bg-[#D4F0EB]"
          >
            View My Projects
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-[#12968A] bg-[#EAF3F1] px-6 py-2.5 text-sm font-semibold text-[#12968A] transition hover:bg-[#D4F0EB]"
          >
            Contact Me
          </a>
        </div>

      </div>
    </section>
  );
}