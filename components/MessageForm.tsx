"use client";

import { FormEvent } from "react";

export default function MessageForm() {
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    const res = await fetch("https://formspree.io/f/xaenjdok", {
      method: "POST",
      body: new FormData(form),
      headers: {
        Accept: "application/json",
      },
    });

    if (res.ok) {
      form.reset();
    } else {
      alert("Something went wrong, please try again.");
    }
  };

  return (
    <div className="border-t border-[#DCE7E5] pt-6 md:border-l md:border-t-0 md:pl-6 md:pt-0">
      <h2 className="text-xl font-black tracking-tight text-[#173B36] md:text-2xl">
        Send Me a Message
      </h2>

      <p className="mt-2 text-xs text-[#456560]">
        Feel free to send me a message.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-2">
        <input
          type="text"
          name="name"
          placeholder="Name"
          required
          className="w-full rounded-lg border border-[#DCE7E5] bg-[#FFFFFF] px-2.5 py-2 text-sm text-[#173B36] outline-none transition placeholder:text-[#8FA6A2] focus:border-[#12968A]"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="w-full rounded-lg border border-[#DCE7E5] bg-[#FFFFFF] px-2.5 py-2 text-sm text-[#173B36] outline-none transition placeholder:text-[#8FA6A2] focus:border-[#12968A]"
        />

        <textarea
          name="message"
          rows={3}
          placeholder="Write your message..."
          required
          className="w-full resize-none rounded-lg border border-[#DCE7E5] bg-[#FFFFFF] px-2.5 py-2 text-sm text-[#173B36] outline-none transition placeholder:text-[#8FA6A2] focus:border-[#12968A]"
        />

        <button
          type="submit"
          className="w-full rounded-lg bg-[#12968A] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#0C6B62] active:bg-[#0C6B62]"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}