export default function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-3xl">

        <h2 className="text-center text-3xl font-black text-heading md:text-4xl">
          About Me
        </h2>

        <div className="mt-8 rounded-2xl bg-white/70 p-6 shadow-[0_14px_35px_rgba(18,150,138,0.16)] backdrop-blur-sm transition duration-300 hover:border hover:border-primary/50">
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
  );
}