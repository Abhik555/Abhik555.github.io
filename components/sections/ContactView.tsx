"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { isRealUrl, isTodoValue } from "@/lib/utils";

function formatKolkataTime(): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: SITE_CONFIG.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

export function ContactView() {
  const [localTime, setLocalTime] = useState<string>("--:--:-- IST");
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">(
    "idle"
  );

  useEffect(() => {
    const tick = () => setLocalTime(`${formatKolkataTime()} IST`);
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const activeSocials = SITE_CONFIG.socials.filter((s) => isRealUrl(s.href));
  const hasLocation = !isTodoValue(SITE_CONFIG.locationLabel);
  const hasEndpoint = SITE_CONFIG.contactFormEndpoint.trim().length > 0;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorMsg("Enter your name, email address, and message before sending.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setErrorMsg("Enter a valid email address.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(SITE_CONFIG.contactFormEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: senderEmail.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setName("");
      setSenderEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg(
        `Unable to send via form right now. Write directly to ${SITE_CONFIG.email}.`
      );
    }
  };

  return (
    <>
      <section className="surface-ink py-16 sm:py-24 border-b border-[var(--ink-border)]">
        <div className="container-grid">
          <div className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--accent)] mb-4">
            04 · CONTACT
          </div>
          <h1
            tabIndex={-1}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight focus:outline-none"
          >
            Contact
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[var(--ink-muted)] max-w-[58ch] leading-relaxed">
            {SITE_CONFIG.availabilityLine}
          </p>

          <div className="mt-12 sm:mt-16 pt-10 border-t border-[var(--ink-border)] flex flex-col gap-6">
            <span className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              DIRECT EMAIL
            </span>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              data-cursor="link"
              className="font-display text-[clamp(1.7rem,5.2vw,4.4rem)] font-bold tracking-tight leading-[1.06] text-[var(--ink-fg)] hover:text-[var(--accent)] transition-colors break-all"
            >
              {SITE_CONFIG.email}
            </a>
            <div className="flex flex-wrap items-center gap-3">
              <CopyEmailButton email={SITE_CONFIG.email} />
              <MagneticButton href={`mailto:${SITE_CONFIG.email}`} variant="primary">
                <span>Compose email</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <section className="surface-paper py-16 sm:py-24">
        <div className="container-grid grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <h2 className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--surface-accent)] mb-3">
                LOCAL TIME
              </h2>
              <p className="font-mono-tabular text-2xl sm:text-3xl font-medium text-[var(--paper-fg)]">
                {localTime}
              </p>
              {hasLocation && (
                <p className="mt-1 text-sm text-[var(--paper-muted)]">
                  {SITE_CONFIG.locationLabel}
                </p>
              )}
            </div>

            <div>
              <h2 className="font-mono-tabular text-xs uppercase tracking-[0.14em] text-[var(--surface-accent)] mb-3">
                PROFILES
              </h2>
              {activeSocials.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {activeSocials.map((social) => (
                    <MagneticButton
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </MagneticButton>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[var(--paper-muted)] leading-relaxed max-w-[40ch]">
                  External links for LinkedIn, GitHub, and LeetCode appear here once
                  configured in site metadata.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            {hasEndpoint ? (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper)] p-6 sm:p-8 flex flex-col gap-5"
              >
                <h2 className="font-display text-2xl font-semibold tracking-tight">
                  Send a note
                </h2>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-tabular text-xs uppercase tracking-[0.12em] text-[var(--paper-muted)] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={Boolean(errorMsg && !name.trim())}
                    className="w-full min-h-11 px-4 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-elevated)] text-base text-[var(--paper-fg)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-tabular text-xs uppercase tracking-[0.12em] text-[var(--paper-muted)] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    aria-invalid={Boolean(errorMsg && !senderEmail.trim())}
                    className="w-full min-h-11 px-4 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-elevated)] text-base text-[var(--paper-fg)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-tabular text-xs uppercase tracking-[0.12em] text-[var(--paper-muted)] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={Boolean(errorMsg && !message.trim())}
                    className="w-full p-4 rounded-xl border border-[var(--paper-border)] bg-[var(--paper-elevated)] text-[var(--paper-fg)]"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-sm font-medium text-[var(--surface-accent)]">
                    {errorMsg}
                  </p>
                )}

                {status === "sent" && (
                  <p
                    role="status"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[var(--paper-fg)]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--surface-accent)]" aria-hidden="true" />
                    <span>Message delivered. I will reply via email.</span>
                  </p>
                )}

                <MagneticButton
                  type="submit"
                  variant="primary"
                  disabled={status === "submitting"}
                  className="w-fit"
                >
                  <span>
                    {status === "submitting" ? "Sending..." : "Send message"}
                  </span>
                </MagneticButton>
              </form>
            ) : (
              <div className="rounded-2xl border border-[var(--paper-border)] bg-[var(--paper-elevated)] p-6 sm:p-8 flex flex-col gap-4">
                <h2 className="font-display text-2xl font-semibold tracking-tight">
                  Direct outreach
                </h2>
                <p className="text-base text-[var(--paper-muted)] leading-relaxed max-w-[54ch]">
                  Email is the fastest channel for interview scheduling, engineering
                  roles, and technical questions. Use the copy button or compose link
                  above, or download the résumé PDF directly.
                </p>
                <div className="pt-2">
                  <MagneticButton
                    href={SITE_CONFIG.resumeHref}
                    download
                    variant="secondary"
                  >
                    <span>Download résumé (PDF)</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
