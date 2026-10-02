import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-screen items-center justify-center px-4 py-24 sm:px-6"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">

        <div className="order-1 flex justify-center pt-2 md:order-2">
          <img
            src="/profile.jpg"
            alt="Samiha Islam"
            className="h-64 w-64 max-[312px]:scale-100 scale-110 rounded-full border-4 border-secondary object-cover sm:h-72 sm:w-72 md:h-80 md:w-80"
          />
        </div>

        
        <div className="order-2 text-center md:order-1 md:text-left">

          <p className="mb-4 text-sm font-semibold uppercase text-primary sm:text-base md:text-xl">
            Hello, I'm
          </p>

          <h1 className="text-3xl font-black text-heading sm:text-4xl md:text-6xl">
            Samiha Islam
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-text sm:text-base md:text-xl">
            An aspiring AI and machine learning enthusiast with a growing
            interest in research and practical problem solving.
          </p>

          
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">

            <a
              href="#projects"
              className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-hover"
            >
              View My Projects
            </a>

            <a
              href="/Samiha_Islam_Resume.pdf"
              download
              className="rounded-md border border-primary bg-transparent px-4 py-2 text-sm font-semibold text-primary transition hover:bg-button"
            >
              Download Resume
            </a>

          </div>

          
          <div className="mt-6 flex justify-center gap-2.5 md:justify-start">
            <a
              href="https://github.com/samiha-islam"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-button text-primary transition duration-200 hover:scale-110 hover:bg-button-hover focus:outline-3 focus:outline-primary"
            >
              <FaGithub className="text-[21px]" />
            </a>

            <a
              href="mailto:islamsamiha151@gmail.com"
              aria-label="Email"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-button text-primary transition duration-200 hover:scale-110 hover:bg-button-hover focus:outline-3 focus:outline-primary"
            >
              <MdEmail className="text-[21px]" />
            </a>

            <a
              href="https://wa.me/8801864765006"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-button text-primary transition duration-200 hover:scale-110 hover:bg-button-hover focus:outline-3 focus:outline-primary"
            >
              <FaWhatsapp className="text-[21px]" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}