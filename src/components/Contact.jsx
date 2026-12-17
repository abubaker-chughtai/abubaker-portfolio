import { useEffect, useId, useRef, useState } from "react";
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Copy, Send } from "lucide-react";
import { profile } from "../data/profile.js";
import Reveal from "./Reveal.jsx";
import SectionHeader from "./SectionHeader.jsx";

const TOPICS = [
  "Hiring / internship",
  "Freelance project",
  "Business partnership",
  "BuildCalcs",
  "SchoolOS AI",
  "SkyBizz",
  "Something else",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE_LENGTH = 20;
const MIN_FORM_TIME_MS = 800;
const DUPLICATE_COOLDOWN_MS = 30000;

function getAccessKey() {
  const raw = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "").trim();
  if (!raw || raw === "your_web3forms_access_key_here") return "";
  return raw;
}

function validateFields(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }
  if (!values.email.trim() || !EMAIL_RE.test(values.email.trim())) {
    errors.email = "Please enter a valid email address in the format name@example.com.";
  }
  if (!TOPICS.includes(values.topic)) {
    errors.topic = "Please select a topic from the list.";
  }
  if (values.message.trim().length < MIN_MESSAGE_LENGTH) {
    errors.message = `Please write at least ${MIN_MESSAGE_LENGTH} characters so I have enough context.`;
  }
  return errors;
}

export default function Contact({
  defaultTopic = "Hiring / internship",
  sectionIndex = "07 — Contact",
  accessKeyOverride,
}) {
  const uid = useId();
  const mountedAtRef = useRef(0);
  const submittingRef = useRef(false);
  const lastSubmittedRef = useRef({ signature: "", at: 0 });
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const topicRef = useRef(null);
  const messageRef = useRef(null);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const resolvedKey = accessKeyOverride !== undefined ? accessKeyOverride : getAccessKey();
  const isKeyMissing = !resolvedKey;

  const [values, setValues] = useState({
    name: "",
    email: "",
    topic: TOPICS.includes(defaultTopic) ? defaultTopic : TOPICS[0],
    message: "",
    botcheck: false,
  });

  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error | too_fast
  const [copied, setCopied] = useState(false);

  const errors = validateFields(values);
  const showError = (field) => Boolean((touched[field] || submitAttempted) && errors[field]);

  const focusFirstInvalid = (errs) => {
    if (errs.name) nameRef.current?.focus();
    else if (errs.email) emailRef.current?.focus();
    else if (errs.topic) topicRef.current?.focus();
    else if (errs.message) messageRef.current?.focus();
  };

  const handleChange = (field) => (e) => {
    const val = field === "botcheck" ? e.target.checked : e.target.value;
    setValues((prev) => ({ ...prev, [field]: val }));
    if (status === "error" || status === "too_fast" || status === "duplicate") {
      setStatus("idle");
    }
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitAttempted(true);

    const currentErrors = validateFields(values);
    if (Object.keys(currentErrors).length > 0) {
      focusFirstInvalid(currentErrors);
      return;
    }

    if (isKeyMissing) {
      return;
    }

    // Silent honeypot trap for automated spam bots
    if (values.botcheck) {
      setStatus("success");
      return;
    }

    // Minimum time-on-form check
    if (Date.now() - mountedAtRef.current < MIN_FORM_TIME_MS) {
      setStatus("too_fast");
      return;
    }

    const signature = [
      values.name.trim().toLowerCase(),
      values.email.trim().toLowerCase(),
      values.topic,
      values.message.trim(),
    ].join("|");

    if (submittingRef.current) {
      return;
    }

    if (
      lastSubmittedRef.current.signature === signature &&
      Date.now() - lastSubmittedRef.current.at < DUPLICATE_COOLDOWN_MS
    ) {
      setStatus("duplicate");
      return;
    }

    submittingRef.current = true;
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: resolvedKey,
          subject: `[${values.topic}] Message from ${values.name.trim()} — abubakerchughtai.me`,
          from_name: values.name.trim(),
          name: values.name.trim(),
          email: values.email.trim(),
          topic: values.topic,
          message: values.message.trim(),
          botcheck: values.botcheck ? "true" : "",
        }),
      });

      const result = await response.json().catch(() => null);
      if (response.ok && result && result.success) {
        lastSubmittedRef.current = { signature, at: Date.now() };
        setStatus("success");
        setValues({
          name: "",
          email: "",
          topic: TOPICS.includes(defaultTopic) ? defaultTopic : TOPICS[0],
          message: "",
          botcheck: false,
        });
        setTouched({});
        setSubmitAttempted(false);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      submittingRef.current = false;
    }
  };

  const nameId = `${uid}-name`;
  const nameErrId = `${uid}-name-err`;
  const emailId = `${uid}-email`;
  const emailHintId = `${uid}-email-hint`;
  const emailErrId = `${uid}-email-err`;
  const topicId = `${uid}-topic`;
  const topicErrId = `${uid}-topic-err`;
  const msgId = `${uid}-message`;
  const msgHintId = `${uid}-message-hint`;
  const msgErrId = `${uid}-message-err`;
  const botId = `${uid}-botcheck`;

  const emailDescribedBy = showError("email")
    ? `${emailHintId} ${emailErrId}`
    : emailHintId;
  const msgDescribedBy = showError("message")
    ? `${msgHintId} ${msgErrId}`
    : msgHintId;

  return (
    <section id="contact" className="nb-section">
      <div className="nb-container">
        <Reveal>
          <SectionHeader
            index={sectionIndex}
            title="Start a conversation."
            copy="Open to full-time engineering roles, freelance builds, product partnerships, and internships. Send a note about a project, BuildCalcs, SchoolOS AI, or SkyBizz—or reach out via email, LinkedIn, or phone."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12">
          {/* Direct Channels Ledger */}
          <Reveal>
            <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-neutral)]">
              <div className="py-5">
                <p className="nb-mono text-[var(--text-muted)]">Direct Email</p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="nb-link break-all text-[1rem] font-medium"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="nb-icon-btn"
                  >
                    {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 py-5">
                <div>
                  <p className="nb-mono text-[var(--text-muted)]">LinkedIn</p>
                  <p className="mt-1 text-[0.9375rem] text-[var(--text-secondary)]">
                    linkedin.com/in/abubaker-chughtai-a386aa337
                  </p>
                </div>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="nb-icon-btn shrink-0 no-underline"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 py-5">
                <div>
                  <p className="nb-mono text-[var(--text-muted)]">Phone (Lahore, PK)</p>
                  <p className="mt-1 text-[0.9375rem] text-[var(--text-secondary)]">
                    {profile.phone}
                  </p>
                </div>
                <a
                  href={profile.phoneHref}
                  aria-label={`Call ${profile.phone}`}
                  className="nb-icon-btn shrink-0 no-underline"
                >
                  <span>Call</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center justify-between gap-4 py-5">
                <div>
                  <p className="nb-mono text-[var(--text-muted)]">GitHub</p>
                  <p className="mt-1 text-[0.9375rem] text-[var(--text-secondary)]">
                    github.com/abubaker-chughtai
                  </p>
                </div>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open Abubaker Chughtai on GitHub"
                  className="nb-icon-btn shrink-0 no-underline"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Web3Forms Contact Form */}
          <Reveal>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[4px] border border-[var(--border-neutral)] bg-[var(--bg-surface)] p-6 sm:p-8"
            >
              {isKeyMissing ? (
                <div
                  role="status"
                  className="mb-5 rounded border border-[var(--border-strong)] bg-[var(--bg-paper)] p-4 text-[0.9375rem] text-[var(--text-ink)]"
                >
                  Messages are not available right now, please email me at{" "}
                  <a href={`mailto:${profile.email}`} className="nb-link font-medium">
                    {profile.email}
                  </a>
                  .
                </div>
              ) : null}

              {status === "success" ? (
                <div
                  role="status"
                  data-testid="contact-success"
                  className="mb-5 flex items-start gap-3 rounded border border-[var(--border-strong)] bg-[var(--bg-paper)] p-4 text-[0.9375rem] text-[var(--text-ink)]"
                >
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium">Message sent — thank you.</p>
                    <p className="mt-1 text-[var(--text-secondary)]">
                      I received your note and usually reply within 1 to 2 days.
                    </p>
                  </div>
                </div>
              ) : null}

              {status === "error" ? (
                <div
                  role="alert"
                  data-testid="contact-error"
                  className="mb-5 flex items-start gap-3 rounded border border-[var(--accent)] bg-[var(--accent-tint)] p-4 text-[0.9375rem] text-[var(--text-ink)]"
                >
                  <AlertCircle
                    size={20}
                    className="mt-0.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium">Could not send your message right now.</p>
                    <p className="mt-1 text-[var(--text-secondary)]">
                      Please email me directly at{" "}
                      <a href={`mailto:${profile.email}`} className="nb-link font-medium">
                        {profile.email}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              ) : null}

              {status === "too_fast" ? (
                <div
                  role="alert"
                  className="mb-5 rounded border border-[var(--border-strong)] bg-[var(--bg-paper)] p-3.5 text-[0.9375rem] text-[var(--text-ink)]"
                >
                  Please wait a moment and press Send again, or email me at{" "}
                  <a href={`mailto:${profile.email}`} className="nb-link">
                    {profile.email}
                  </a>
                  .
                </div>
              ) : null}

              {status === "duplicate" ? (
                <div
                  role="status"
                  data-testid="contact-duplicate"
                  className="mb-5 rounded border border-[var(--border-strong)] bg-[var(--bg-paper)] p-3.5 text-[0.9375rem] text-[var(--text-ink)]"
                >
                  This message was just submitted. Update your note before sending another copy.
                </div>
              ) : null}

              {/* Honeypot field (hidden visually & from assistive tech) */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor={botId}>Do not check this box if you are human</label>
                <input
                  id={botId}
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  checked={values.botcheck}
                  onChange={handleChange("botcheck")}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor={nameId} className="block text-[0.9375rem] font-medium text-[var(--text-ink)]">
                    Name
                  </label>
                  <input
                    ref={nameRef}
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange("name")}
                    onBlur={handleBlur("name")}
                    aria-invalid={showError("name") ? "true" : "false"}
                    aria-describedby={showError("name") ? nameErrId : undefined}
                    className="nb-input mt-1.5"
                  />
                  {showError("name") ? (
                    <p id={nameErrId} className="mt-1.5 flex items-center gap-1.5 text-[0.875rem] text-[var(--accent)]">
                      <AlertCircle size={15} className="shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor={emailId} className="block text-[0.9375rem] font-medium text-[var(--text-ink)]">
                    Email
                  </label>
                  <span id={emailHintId} className="visually-hidden">
                    Format: name@example.com
                  </span>
                  <input
                    ref={emailRef}
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange("email")}
                    onBlur={handleBlur("email")}
                    aria-invalid={showError("email") ? "true" : "false"}
                    aria-describedby={emailDescribedBy}
                    className="nb-input mt-1.5"
                  />
                  {showError("email") ? (
                    <p id={emailErrId} className="mt-1.5 flex items-center gap-1.5 text-[0.875rem] text-[var(--accent)]">
                      <AlertCircle size={15} className="shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor={topicId} className="block text-[0.9375rem] font-medium text-[var(--text-ink)]">
                  Topic
                </label>
                <select
                  ref={topicRef}
                  id={topicId}
                  name="topic"
                  required
                  value={values.topic}
                  onChange={handleChange("topic")}
                  onBlur={handleBlur("topic")}
                  aria-invalid={showError("topic") ? "true" : "false"}
                  aria-describedby={showError("topic") ? topicErrId : undefined}
                  className="nb-input mt-1.5"
                >
                  {TOPICS.map((topicOption) => (
                    <option key={topicOption} value={topicOption}>
                      {topicOption}
                    </option>
                  ))}
                </select>
                {showError("topic") ? (
                  <p id={topicErrId} className="mt-1.5 flex items-center gap-1.5 text-[0.875rem] text-[var(--accent)]">
                    <AlertCircle size={15} className="shrink-0" aria-hidden="true" />
                    <span>{errors.topic}</span>
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label htmlFor={msgId} className="block text-[0.9375rem] font-medium text-[var(--text-ink)]">
                    Message
                  </label>
                  <span id={msgHintId} className="nb-mono text-[var(--text-muted)]">
                    Min {MIN_MESSAGE_LENGTH} characters
                  </span>
                </div>
                <textarea
                  ref={msgRefHelper(messageRef)}
                  id={msgId}
                  name="message"
                  rows={4}
                  required
                  minLength={MIN_MESSAGE_LENGTH}
                  value={values.message}
                  onChange={handleChange("message")}
                  onBlur={handleBlur("message")}
                  aria-invalid={showError("message") ? "true" : "false"}
                  aria-describedby={msgDescribedBy}
                  className="nb-input mt-1.5 resize-y"
                />
                {showError("message") ? (
                  <p id={msgErrId} className="mt-1.5 flex items-center gap-1.5 text-[0.875rem] text-[var(--accent)]">
                    <AlertCircle size={15} className="shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === "sending" || isKeyMissing}
                  className="nb-btn-primary"
                >
                  <Send size={16} aria-hidden="true" />
                  <span>{status === "sending" ? "Sending..." : "Send message"}</span>
                </button>

                <p className="text-[0.875rem] text-[var(--text-muted)]">
                  Usually replies within 1–2 days.
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function msgRefHelper(ref) {
  return ref;
}
