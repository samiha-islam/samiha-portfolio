import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import MessageForm from "./MessageForm";

export default function Contact() {
  return (
    <section id="contact" className="px-4 py-12">
      <h2 className="mb-10 text-center text-3xl font-black text-heading md:text-4xl">
        Contact
      </h2>

      <div className="mx-auto grid max-w-2xl gap-5 rounded-2xl bg-white/70 p-5 shadow-[0_14px_35px_rgba(18,150,138,0.16)] backdrop-blur-sm transition duration-300 hover:border hover:border-primary/50 md:grid-cols-2 md:p-7">

        <div className="flex flex-col justify-center text-center md:text-left">
          <h2 className="text-2xl font-black tracking-tight text-heading md:text-3xl">
            Let's Connect
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm text-text md:mx-0">
            I'm always open to collaboration, conversations, and new opportunities.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">

            <a
              href="mailto:islamsamiha151@gmail.com"
              aria-label="Email"
              className="rounded-lg border border-secondary bg-button p-2.5 text-primary transition hover:border-primary hover:bg-button-hover"
            >
              <MdEmail className="text-lg" />
            </a>

            <a
              href="https://github.com/samiha-islam"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-secondary bg-button p-2.5 text-primary transition hover:border-primary hover:bg-button-hover"
            >
              <FaGithub className="text-lg" />
            </a>

            <a
              href="https://wa.me/8801864765006"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="rounded-lg border border-secondary bg-button p-2.5 text-primary transition hover:border-primary hover:bg-button-hover"
            >
              <FaWhatsapp className="text-lg" />
            </a>

          </div>
        </div>

        <MessageForm />

      </div>
    </section>
  );
}