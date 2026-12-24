"use client";

import { useEffect, useRef, useState } from "react";

import { validateUserInput } from "@/lib/input-security";
import { contactConfig, siteConfig } from "@/lib/site-data";

export function ContactInterestForm() {
  const formRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [mountedAt, setMountedAt] = useState(0);
  const [lastSubmittedAt, setLastSubmittedAt] = useState(0);

  useEffect(() => {
    setMountedAt(Date.now());
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const honeypot = String(formData.get("botcheck") ?? "").trim();
    const now = Date.now();

    if (honeypot) {
      return;
    }

    if (mountedAt && now - mountedAt < 4000) {
      setStatus("error");
      setStatusMessage("Please take a moment to complete the form before submitting.");
      return;
    }

    if (lastSubmittedAt && now - lastSubmittedAt < 15000) {
      setStatus("error");
      setStatusMessage("Please wait a few seconds before sending another message.");
      return;
    }

    const fields = {
      name: validateUserInput(formData.get("name"), { label: "Name", minLength: 2, maxLength: 80 }),
      email: validateUserInput(formData.get("email"), {
        label: "Email",
        minLength: 5,
        maxLength: 120,
        allowPattern: /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/
      }),
      company: validateUserInput(formData.get("company"), { label: "Company", maxLength: 120 }),
      interest: validateUserInput(formData.get("interest"), { label: "Interest", maxLength: 80 }),
      timeline: validateUserInput(formData.get("timeline"), { label: "Timeline", maxLength: 80 }),
      role: validateUserInput(formData.get("role"), { label: "Technical context", maxLength: 120 }),
      message: validateUserInput(formData.get("message"), {
        label: "Message",
        minLength: 20,
        maxLength: 2000,
        allowMultiline: true
      })
    };
    const invalidField = Object.values(fields).find((field) => !field.ok);

    if (invalidField) {
      setStatus("error");
      setStatusMessage(invalidField.message);
      return;
    }

    const name = fields.name.value;
    const email = fields.email.value;
    const company = fields.company.value;
    const interest = fields.interest.value;
    const timeline = fields.timeline.value;
    const role = fields.role.value;
    const message = fields.message.value;

    setIsSubmitting(true);
    setStatus("idle");
    setStatusMessage("");

    if (!siteConfig.contactFormAccessKey) {
      setStatus("error");
      setStatusMessage(
        `The form is not configured yet. Please reach out via LinkedIn: ${siteConfig.linkedin}`
      );
      setIsSubmitting(false);
      return;
    }

    formData.set("name", name);
    formData.set("email", email);
    formData.set("company", company);
    formData.set("interest", interest);
    formData.set("timeline", timeline);
    formData.set("role", role);
    formData.set("message", message);
    // Web3Forms payload: public-safe access key, no destination email exposed.
    formData.append("access_key", siteConfig.contactFormAccessKey);
    formData.append("subject", "New portfolio technical conversation");
    formData.append("from_name", "Atharva Gham portfolio");
    formData.append("replyto", email);

    try {
      const response = await fetch(siteConfig.contactFormEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(Object.fromEntries(formData.entries()))
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok || payload?.success === false) {
        throw new Error(payload?.message || "Submission failed");
      }

      setStatus("success");
      setStatusMessage("Message sent successfully. I will review it and follow up directly.");
      setLastSubmittedAt(now);
      formRef.current?.reset();
    } catch {
      setStatus("error");
      setStatusMessage(
        "The form could not be delivered right now. Please try again shortly."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <div className="form-intro">
        <h2>Start a technical conversation.</h2>
        <p>Share the technical context. I review messages directly and keep contact details private.</p>
      </div>

      <form ref={formRef} className="form" onSubmit={handleSubmit}>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="company-website">Company website</label>
          <input id="company-website" type="text" name="botcheck" tabIndex="-1" autoComplete="off" />
        </div>

        <fieldset>
          <legend>Contact details</legend>
          <div className="form-grid">
            <label className="field">
              <span>Name</span>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                autoComplete="name"
                maxLength="80"
                required
              />
            </label>

            <label className="field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                placeholder="name@company.com"
                autoComplete="email"
                inputMode="email"
                maxLength="120"
                required
              />
            </label>

            <label className="field">
              <span>Company</span>
              <input
                type="text"
                name="company"
                placeholder="Company or organization"
                autoComplete="organization"
                maxLength="120"
              />
            </label>

            <label className="field">
              <span>Interest</span>
              <select name="interest" defaultValue="Backend systems" required>
                <option>Backend systems</option>
                <option>Platform engineering</option>
                <option>Security engineering</option>
                <option>AI security</option>
                <option>Low-level systems</option>
                <option>Research discussion</option>
                <option>Collaboration</option>
                <option>Other</option>
              </select>
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Engineering context</legend>
          <div className="form-grid">
            <label className="field">
              <span>Timeline</span>
              <input
                type="text"
                name="timeline"
                placeholder="Immediate, this quarter, or exploratory"
                maxLength="80"
              />
            </label>

            <label className="field">
              <span>Technical context</span>
              <input
                type="text"
                name="role"
                placeholder="System, project, team, or research area"
                maxLength="120"
              />
            </label>

            <label className="field field-full">
              <span>Why this conversation?</span>
              <textarea
                name="message"
                rows="6"
                placeholder="Share the problem space, engineering context, and why the discussion would be useful."
                minLength="20"
                maxLength="2000"
                required
              />
            </label>
          </div>
        </fieldset>

        <label className="consent-row">
          <input type="checkbox" name="consent" value="agreed" required />
          <span>I understand this message is sent privately for review and direct contact details are shared selectively.</span>
        </label>

        <div className="form-end">
          <p>
            {contactConfig.deliveryNote} {contactConfig.phonePolicy}
          </p>

          <button type="submit" className="btn" disabled={isSubmitting}>
            {isSubmitting ? "Sending message..." : "Send message"}
          </button>
        </div>

        {statusMessage ? (
          <p className={`form-status form-status-${status === "success" ? "success" : "error"}`} role="status">
            {statusMessage}
          </p>
        ) : null}
      </form>
    </div>
  );
}
