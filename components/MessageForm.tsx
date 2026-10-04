"use client";

import { SubmitEvent } from "react";

export default function MessageForm() {
  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    const res = await fetch("https://formspree.io/f/xyezrlkz", {
      method: "POST",
      body: new FormData(form),
      headers: {
        Accept: "application/json",
      },
    });

    if (res.ok) {
      form.reset();
      alert("Message sent successfully!");
    } else {
      alert("Something went wrong, please try again.");
    }
  };

  return (
    <div className="border-t border-secondary pt-6 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
      <h2 className="text-lg font-black tracking-tight text-heading sm:text-2xl">
        Send Me a Message
      </h2>

      <p className="mt-2 text-xs text-text">
        Feel free to send me a message.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-2">
        <input
          type="text"
          name="name"
          placeholder="Name"
          required
          className="w-full rounded-lg border border-secondary bg-surface px-2.5 py-2 text-sm text-heading outline-none transition placeholder:text-text focus:border-primary"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="w-full rounded-lg border border-secondary bg-surface px-2.5 py-2 text-sm text-heading outline-none transition placeholder:text-text focus:border-primary"
        />

        <textarea
          name="message"
          rows={3}
          placeholder="Write your message..."
          required
          className="w-full resize-none rounded-lg border border-secondary bg-surface px-2.5 py-2 text-sm text-heading outline-none transition placeholder:text-text focus:border-primary"
        />

        <button
          type="submit"
          className="w-full rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white transition hover:brightness-90 active:brightness-90"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}