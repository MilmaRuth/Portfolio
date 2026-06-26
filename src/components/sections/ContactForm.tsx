"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { contact } from "@/lib/content";

const f = contact.form.fields;

const fieldClass =
  "w-full rounded-btn border border-sand bg-bg px-4 py-3 font-body text-sm text-ink placeholder:text-mocha/60 transition-colors focus:border-caramel focus:outline-none";
const labelClass = "mb-2 block font-body text-sm font-medium text-espresso";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Ligar aqui a um endpoint/serviço (ex.: /api/contact, Formspree, Resend).
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-card border border-sand/70 bg-bg p-7 sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            {f.name.label}
          </label>
          <input id="name" name="name" type="text" required placeholder={f.name.placeholder} className={fieldClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            {f.email.label}
          </label>
          <input id="email" name="email" type="email" required placeholder={f.email.placeholder} className={fieldClass} />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="subject" className={labelClass}>
          {f.subject.label}
        </label>
        <input id="subject" name="subject" type="text" placeholder={f.subject.placeholder} className={fieldClass} />
      </div>

      <div className="mt-5">
        <label htmlFor="message" className={labelClass}>
          {f.message.label}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={f.message.placeholder}
          className={`${fieldClass} resize-none`}
        />
      </div>

      <div className="mt-7 flex items-center gap-4">
        <Button type="submit">{contact.form.submit}</Button>
        {sent ? (
          <p className="font-body text-sm text-bronze" role="status">
            Mensagem pronta a enviar — liga o teu serviço de email para a entregar.
          </p>
        ) : null}
      </div>
    </form>
  );
}
