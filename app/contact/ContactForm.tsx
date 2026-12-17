"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { sendContactMessage } from "./actions";

const fieldClass =
  "mt-2 block w-full min-w-0 border-b border-foreground/45 bg-transparent py-2 text-[clamp(1.25rem,2.4vw,1.75rem)] leading-snug focus:border-foreground focus:outline-none focus-visible:shadow-[0_1px_0_var(--color-foreground)]";

function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <span className="relative block text-xs text-black group-focus-within:text-foreground">
      <span
        aria-hidden="true"
        className="absolute top-0 right-full mr-1 -translate-x-1 opacity-0 group-focus-within:translate-x-0 group-focus-within:opacity-100 motion-safe:transition-[opacity,translate]"
      >
        &gt;
      </span>
      {children}
    </span>
  );
}

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    setPending(true);
    setStatus("");

    try {
      const result = await sendContactMessage(data);
      if (result.ok) form.reset();
      setStatus(result.message);
    } catch {
      setStatus("Your message couldn’t be sent. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="min-w-0">
      <fieldset
        disabled={pending}
        className="grid min-w-0 gap-8 sm:grid-cols-2 sm:gap-x-6"
      >
        <label className="group block min-w-0">
          <FieldLabel>Your name</FieldLabel>
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            className={fieldClass}
          />
        </label>

        <label className="group block min-w-0">
          <FieldLabel>Your email</FieldLabel>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className={fieldClass}
          />
        </label>

        <label className="group block min-w-0 sm:col-span-2">
          <FieldLabel>Your message</FieldLabel>
          <textarea
            name="message"
            required
            maxLength={5000}
            rows={4}
            placeholder="What do you have in mind?"
            className={`${fieldClass} resize-y placeholder:text-foreground/30`}
          />
        </label>

        <div hidden>
          <label>
            Leave this field empty
            <input name="website" autoComplete="off" tabIndex={-1} />
          </label>
        </div>

        <div className="grid justify-items-center sm:col-span-2">
          <button
            type="submit"
            className="group inline-flex min-h-12 cursor-pointer items-center justify-between gap-6 border border-foreground px-4 py-3 text-sm hover:bg-foreground hover:text-background focus-visible:bg-foreground focus-visible:text-background disabled:cursor-wait disabled:opacity-50 motion-safe:transition-colors"
          >
            {pending ? "Sending…" : "Send message"}
            <span
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.75 motion-safe:group-hover:-translate-y-0.75 motion-safe:group-focus-visible:translate-x-0.75 motion-safe:group-focus-visible:-translate-y-0.75"
            >
              ↗
            </span>
          </button>
          <p
            role="status"
            className="mt-3 text-center text-xs text-text-secondary empty:mt-0"
          >
            {status}
          </p>
        </div>
      </fieldset>
    </form>
  );
}
