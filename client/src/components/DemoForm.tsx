import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import {
  currentPublicPath,
  getAttributionSource,
  trackOutreachEvent,
} from "@/lib/outreach";

type DemoFormProps = {
  idPrefix?: string;
  compact?: boolean;
};

type ContactResponse = {
  ok?: boolean;
  message?: string;
};

export default function DemoForm({
  idPrefix = "demo",
  compact = false,
}: DemoFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [startedAt] = useState(() => Date.now());
  const statusRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (submitted) statusRef.current?.focus();
  }, [submitted]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    setSubmitting(true);
    setStatus("Sending your demo request…");
    setSubmitted(false);
    trackOutreachEvent(
      "button_click",
      compact ? "footer_demo_submit" : "schools_demo_submit"
    );

    try {
      const response = await fetch("/api/schools/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactName: String(formData.get("contactName") ?? "").trim(),
          schoolName: String(formData.get("schoolName") ?? "").trim(),
          role: String(formData.get("role") ?? "").trim(),
          phone: String(formData.get("phone") ?? "").trim(),
          workEmail: String(formData.get("workEmail") ?? "").trim(),
          note: String(formData.get("note") ?? "").trim(),
          consent: formData.get("consent") === "yes",
          website: String(formData.get("website") ?? ""),
          startedAt,
          source: getAttributionSource(),
          path: currentPublicPath(),
        }),
      });

      let result: ContactResponse = {};
      try {
        result = (await response.json()) as ContactResponse;
      } catch {
        // A friendly local fallback below covers non-JSON server responses.
      }

      if (!response.ok || !result.ok) {
        setStatus(
          result.message ||
            "We couldn’t receive your request just now. Your details are still here; please try again."
        );
        return;
      }

      setStatus(
        result.message ||
          "Thank you. Your demo request has been received. The HopeHeart team will follow up using the contact details you shared."
      );
      setSubmitted(true);
      form.reset();
    } catch {
      setStatus(
        "We couldn’t connect just now. Your details are still here; please try again in a little while."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const prefix = idPrefix;
  const formClassName = compact
    ? "outreach-demo-form outreach-demo-form-compact"
    : "outreach-demo-form";

  if (submitted && !compact) {
    return (
      <div
        id={idPrefix}
        className="outreach-demo-form cw-thanks"
        ref={statusRef as unknown as React.RefObject<HTMLDivElement>}
        tabIndex={-1}
        role="status"
        aria-live="polite"
      >
        <img src="/images/hopebuddy.webp" alt="" />
        <h3>Your request is in.</h3>
        <p>{status}</p>
        <ol className="cw-thanks-steps">
          <li>
            <strong>We review your request.</strong> The HopeHeart team reads
            every demo request.
          </li>
          <li>
            <strong>We get in touch.</strong> We use the WhatsApp number or
            email you shared to find a time.
          </li>
          <li>
            <strong>A 15-minute walkthrough.</strong> We show the daily five
            and answer your questions.
          </li>
        </ol>
        <div className="cw-thanks-actions">
          <a className="cw-btn cw-btn-green" href="/#daily">
            Try today’s daily five <ArrowRight size={17} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="cw-flow-back"
            onClick={() => {
              setSubmitted(false);
              setStatus("");
            }}
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id={idPrefix}
      className={formClassName}
      onSubmit={handleSubmit}
      noValidate
      aria-label="Request a HopeHeart school demo"
    >
      <div className="outreach-form-grid">
        <label className="outreach-field" htmlFor={`${prefix}-contact-name`}>
          <span>
            Your name <span aria-hidden="true">*</span>
          </span>
          <input
            id={`${prefix}-contact-name`}
            name="contactName"
            type="text"
            autoComplete="name"
            maxLength={120}
            required
          />
        </label>
        <label className="outreach-field" htmlFor={`${prefix}-school-name`}>
          <span>
            School or academy name <span aria-hidden="true">*</span>
          </span>
          <input
            id={`${prefix}-school-name`}
            name="schoolName"
            type="text"
            autoComplete="organization"
            maxLength={200}
            required
          />
        </label>
        <label className="outreach-field" htmlFor={`${prefix}-role`}>
          <span>
            Your role <span aria-hidden="true">*</span>
          </span>
          <input
            id={`${prefix}-role`}
            name="role"
            type="text"
            autoComplete="organization-title"
            maxLength={120}
            required
          />
        </label>
        <label className="outreach-field" htmlFor={`${prefix}-phone`}>
          <span>
            WhatsApp or phone number <span aria-hidden="true">*</span>
          </span>
          <input
            id={`${prefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            minLength={7}
            maxLength={30}
            pattern="[0-9\+\(\) \-]{7,30}"
            title="Enter a valid phone number with at least 7 digits."
            required
          />
        </label>
        <label
          className="outreach-field outreach-field-full"
          htmlFor={`${prefix}-email`}
        >
          <span>
            Email <span aria-hidden="true">*</span>
          </span>
          <input
            id={`${prefix}-email`}
            name="workEmail"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </label>
        <label
          className="outreach-field outreach-field-full"
          htmlFor={`${prefix}-note`}
        >
          <span>
            Message <span className="outreach-optional">(optional)</span>
          </span>
          <textarea
            id={`${prefix}-note`}
            name="note"
            rows={4}
            maxLength={2500}
          />
        </label>
      </div>

      <p className="outreach-child-warning">
        Please don’t include a child’s name, personal details, or health
        information.
      </p>
      <label className="outreach-consent" htmlFor={`${prefix}-consent`}>
        <input
          id={`${prefix}-consent`}
          name="consent"
          type="checkbox"
          value="yes"
          required
        />
        <span>
          I confirm I’m an adult and agree that HopeHeart may use these details
          to respond to my enquiry.
          <strong> Required.</strong>
        </span>
      </label>

      <div className="outreach-honeypot" aria-hidden="true">
        <label htmlFor={`${prefix}-website`}>Website</label>
        <input
          id={`${prefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <button className="outreach-submit" type="submit" disabled={submitting}>
        {submitting ? "Sending…" : "Request a 15-minute demo"}
        {!submitting && <ArrowRight size={17} aria-hidden="true" />}
      </button>
      <p
        ref={statusRef}
        className="outreach-form-status"
        role="status"
        aria-live="polite"
        tabIndex={-1}
      >
        {status}
      </p>
    </form>
  );
}
