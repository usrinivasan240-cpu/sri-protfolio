"use client";

import { useEffect, useRef, useActionState, useState } from "react";
import { AlertCircle, CheckCircle2, Send, TriangleAlert } from "@/lib/icons";
import { submitContact, type ContactState } from "@/app/contact/actions";
import { cn } from "@/lib/cn";

const initialState: ContactState = { status: "idle", message: "" };

const DELIVERY_SUCCESS: ContactState = {
  status: "success",
  message: "Thanks — your message has been sent. I will get back to you shortly.",
};

const DELIVERY_FAILED: ContactState = {
  status: "error",
  message: "Your message could not be delivered right now. Please try again, or reach out via GitHub or LinkedIn.",
};

const subjects = [
  "Software engineering opportunity",
  "AI & automation project",
  "Research internship",
  "Hackathon / innovation programme",
  "Freelance or startup collaboration",
  "Something else",
];

function Field({
  id,
  label,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-mono text-[0.66rem] tracking-[0.18em] text-dim uppercase">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="flex items-center gap-1.5 text-xs text-danger">
          <AlertCircle size={12} />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-dim">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const [deliveryState, setDeliveryState] = useState<ContactState | null>(null);
  const deliveringRef = useRef<string | null>(null);
  const loadedRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Stamp the render time directly on the DOM node (no re-render needed).
  useEffect(() => {
    const node = loadedRef.current;
    if (!node) return;
    const stamp = String(Date.now());
    node.value = stamp;
    node.defaultValue = stamp;
  }, []);

  // After server validation, deliver to Web3Forms from the browser
  // (their API is front-end oriented and challenges server-side callers).
  useEffect(() => {
    if (state.status !== "validated" || !state.delivery) return;
    const sig = `${state.delivery.submitted_at}:${state.delivery.email}`;
    if (deliveringRef.current === sig) return;
    deliveringRef.current = sig;
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(state.delivery),
          signal: AbortSignal.timeout(15_000),
        });
        const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
        if (cancelled) return;
        if (res.ok && data?.success !== false) {
          formRef.current?.reset();
          setDeliveryState(DELIVERY_SUCCESS);
        } else {
          setDeliveryState(DELIVERY_FAILED);
        }
      } catch {
        if (!cancelled) setDeliveryState(DELIVERY_FAILED);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [state]);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state.status]);

  const display =
    state.status === "validated" ? (deliveryState ?? initialState) : (deliveryState ?? state);
  const busy = pending || state.status === "validated";

  const inputClass = (hasError?: string) =>
    cn(
      "h-11 w-full rounded-md border bg-surface/70 px-3.5 text-sm text-text placeholder:text-dim transition-colors focus:outline-none",
      hasError ? "border-danger focus:border-danger" : "border-line focus:border-accent",
    );

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={() => setDeliveryState(null)}
      noValidate
      className="space-y-5"
    >
      <input type="hidden" name="loaded_at" ref={loadedRef} defaultValue="" />

      {/* Honeypot — hidden from humans and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {display.status !== "idle" && display.message ? (
        <div
          role={display.status === "error" ? "alert" : "status"}
          className={cn(
            "flex items-start gap-3 rounded-lg border px-4 py-3.5 text-sm leading-relaxed",
            display.status === "success" && "border-success/40 bg-success/10 text-success",
            display.status === "warning" && "border-warning/40 bg-warning/10 text-warning",
            display.status === "error" && "border-danger/40 bg-danger/10 text-danger",
          )}
        >
          {display.status === "success" ? (
            <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
          ) : display.status === "warning" ? (
            <TriangleAlert size={16} className="mt-0.5 shrink-0" />
          ) : (
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
          )}
          <span>{display.message}</span>
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Your name" error={display.errors?.name}>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Jane Doe"
            aria-invalid={Boolean(display.errors?.name)}
            aria-describedby={display.errors?.name ? "name-error" : undefined}
            className={inputClass(display.errors?.name)}
          />
        </Field>

        <Field id="email" label="Email address" error={display.errors?.email}>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="jane@company.com"
            aria-invalid={Boolean(display.errors?.email)}
            aria-describedby={display.errors?.email ? "email-error" : undefined}
            className={inputClass(display.errors?.email)}
          />
        </Field>
      </div>

      <Field id="subject" label="Subject" error={display.errors?.subject} hint="Optional">
        <select
          id="subject"
          name="subject"
          className={cn(inputClass(display.errors?.subject), "appearance-none pr-10")}
          defaultValue=""
        >
          <option value="" disabled>
            Select a topic…
          </option>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id="message"
        label="Message"
        error={display.errors?.message}
        hint="10–2000 characters"
      >
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={2000}
          placeholder="Tell me about the role, project or collaboration you have in mind…"
          aria-invalid={Boolean(display.errors?.message)}
          aria-describedby={display.errors?.message ? "message-error" : "message-hint"}
          className={cn(
            inputClass(display.errors?.message),
            "h-auto min-h-[150px] resize-y py-3 leading-relaxed",
          )}
        />
      </Field>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="text-xs leading-relaxed text-dim">
          Protected by server-side validation, honeypot filtering and rate limiting.
        </p>
        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-accent px-6 text-sm font-medium text-white transition-all duration-300 hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? (
            <>
              <span
                aria-hidden
                className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white"
              />
              Sending…
            </>
          ) : (
            <>
              <Send size={15} />
              Send message
            </>
          )}
        </button>
      </div>
    </form>
  );
}
