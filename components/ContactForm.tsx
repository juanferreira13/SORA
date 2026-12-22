"use client";

import { FormEvent, useState } from "react";

type Errors = Partial<Record<"name" | "contact" | "challenge", string>>;
type Status = "idle" | "sending" | "sent" | "error";

/**
 * Formulário de projeto. O destino do envio ainda não foi definido: enquanto
 * NEXT_PUBLIC_FORM_ENDPOINT não estiver configurada, o formulário valida os
 * campos e informa que o envio não está conectado. Não simula sucesso.
 */
export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  function validate(data: FormData): Errors {
    const next: Errors = {};
    if (!String(data.get("name") ?? "").trim()) next.name = "Informe seu nome.";
    if (!String(data.get("contact") ?? "").trim()) next.contact = "Informe um e-mail ou WhatsApp.";
    if (!String(data.get("challenge") ?? "").trim()) next.challenge = "Conte um pouco sobre o desafio.";
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("error");
      setMessage("Revise os campos destacados.");
      form.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
    if (!endpoint) {
      setStatus("error");
      setMessage("O envio ainda não está conectado. Use o contato direto ao lado.");
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!response.ok) throw new Error("request failed");
      form.reset();
      setStatus("sent");
      setMessage("Recebemos sua mensagem. Respondemos em breve.");
    } catch {
      setStatus("error");
      setMessage("Não foi possível enviar agora. Tente novamente ou use o contato direto.");
    }
  }

  const invalid = (key: keyof Errors) => (errors[key] ? "true" : undefined);

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-describedby="form-status">
      <label>
        Name
        <input name="name" autoComplete="name" required aria-invalid={invalid("name")} />
        {errors.name && <span className="error">{errors.name}</span>}
      </label>
      <label>
        Company
        <input name="company" autoComplete="organization" />
      </label>
      <label className="full">
        Email or WhatsApp
        <input name="contact" autoComplete="email" required aria-invalid={invalid("contact")} />
        {errors.contact && <span className="error">{errors.contact}</span>}
      </label>
      <label>
        Project type
        <select name="projectType" defaultValue="">
          <option value="" disabled>
            Selecione
          </option>
          <option>Website</option>
          <option>Sistema ou aplicação</option>
          <option>Dashboard ou BI</option>
          <option>Automação ou integração</option>
          <option>Não sei ainda</option>
        </select>
      </label>
      <label>
        Expected timeline
        <select name="timeline" defaultValue="">
          <option value="" disabled>
            Selecione
          </option>
          <option>Até 1 mês</option>
          <option>De 1 a 3 meses</option>
          <option>Mais de 3 meses</option>
          <option>A definir</option>
        </select>
      </label>
      <label className="full">
        What do you need?
        <textarea name="need" rows={3} />
      </label>
      <label className="full">
        Tell us about your challenge
        <textarea name="challenge" rows={5} required aria-invalid={invalid("challenge")} />
        {errors.challenge && <span className="error">{errors.challenge}</span>}
      </label>
      <div className="full actions">
        <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Enviando..." : "Start a project"}
        </button>
        <p id="form-status" role="status" aria-live="polite" className="status">
          {message}
        </p>
      </div>
    </form>
  );
}
