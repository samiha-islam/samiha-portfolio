import { FaGithub, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import MessageForm from "./MessageForm";

export default function Contact() {
  return (
    <section id="contact" className="px-4 py-12">
      <div className="mx-auto grid max-w-4xl gap-5 rounded-2xl border border-[#DCE7E5] bg-[#FFFFFF] p-5 md:grid-cols-2 md:p-7">
        
        <div className="flex flex-col justify-center text-center md:text-left">
          <h2 className="text-2xl font-black tracking-tight text-[#173B36] md:text-3xl">
            Let's Connect
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-sm text-[#456560] md:mx-0">
            I'm always open to collaboration, conversations, and new opportunities.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="mailto:islamsamiha151@gmail.com"
              aria-label="Email"
              className="rounded-lg border border-[#DCE7E5] bg-[#EAF3F1] p-2.5 text-[#12968A] transition hover:border-[#12968A] hover:bg-[#DCEEEB]"
            >
              <MdEmail className="text-lg" />
            </a>

            <a
              href="https://github.com/samiha-islam"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-[#DCE7E5] bg-[#EAF3F1] p-2.5 text-[#12968A] transition hover:border-[#12968A] hover:bg-[#DCEEEB]"
            >
              <FaGithub className="text-lg" />
            </a>

            <a
              href="https://wa.me/8801864765006"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="rounded-lg border border-[#DCE7E5] bg-[#EAF3F1] p-2.5 text-[#12968A] transition hover:border-[#12968A] hover:bg-[#DCEEEB]"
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