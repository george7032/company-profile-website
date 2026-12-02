import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { contactSubmissionSchema, contactTopics, type ContactSubmissionField } from "@/lib/contact-submission-schema";
import { submitContactSubmission } from "@/lib/contact-submission.functions";

type Feedback = { kind: "success" | "error"; message: string };

const visibleFields = ["name", "email", "organization", "phone", "topic", "message"] as const satisfies readonly ContactSubmissionField[];

export function ContactInquiryForm() {
  const [errors, setErrors] = useState<Partial<Record<ContactSubmissionField, string>>>({});
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = contactSubmissionSchema.safeParse(Object.fromEntries(new FormData(form).entries()));

    if (!parsed.success) {
      const nextErrors: Partial<Record<ContactSubmissionField, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = visibleFields.find((candidate) => candidate === issue.path[0]);
        if (field && !nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setFeedback(null);
      return;
    }

    setErrors({});
    setFeedback(null);
    setIsSubmitting(true);

    try {
      await submitContactSubmission({ data: parsed.data });
      form.reset();
      setFeedback({ kind: "success", message: "Your message has been received and saved. Thank you." });
    } catch {
      setFeedback({ kind: "error", message: "We couldn’t save your message just now. Please try again or contact us by phone or email." });
    } finally {
      setIsSubmitting(false);
    }
  }

  function fieldError(field: ContactSubmissionField) {
    const error = errors[field];
    return error ? <p className="contact-form-error" id={`contact-${field}-error`}>{error}</p> : null;
  }

  return (
    <form className="contact-inquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form-field">
        <Label className="contact-form-label" htmlFor="contact-name">Your name</Label>
        <Input
          id="contact-name"
          name="name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={100}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className="contact-form-control"
        />
        {fieldError("name")}
      </div>

      <div className="contact-form-field">
        <Label className="contact-form-label" htmlFor="contact-email">Email address</Label>
        <Input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className="contact-form-control"
        />
        {fieldError("email")}
      </div>

      <div className="contact-form-field">
        <Label className="contact-form-label" htmlFor="contact-organization">Organization <span>(optional)</span></Label>
        <Input
          id="contact-organization"
          name="organization"
          autoComplete="organization"
          maxLength={120}
          aria-invalid={Boolean(errors.organization)}
          aria-describedby={errors.organization ? "contact-organization-error" : undefined}
          className="contact-form-control"
        />
        {fieldError("organization")}
      </div>

      <div className="contact-form-field">
        <Label className="contact-form-label" htmlFor="contact-phone">Phone number <span>(optional)</span></Label>
        <Input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={32}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          className="contact-form-control"
        />
        {fieldError("phone")}
      </div>

      <div className="contact-form-field contact-form-field-wide">
        <Label className="contact-form-label" htmlFor="contact-topic-trigger">What do you need help with?</Label>
        <Select name="topic" defaultValue="" required>
          <SelectTrigger
            id="contact-topic-trigger"
            aria-invalid={Boolean(errors.topic)}
            aria-describedby={errors.topic ? "contact-topic-error" : undefined}
            className="contact-form-control contact-form-select"
          >
            <SelectValue placeholder="Choose a service" />
          </SelectTrigger>
          <SelectContent>
            {contactTopics.map((topic) => <SelectItem key={topic} value={topic}>{topic}</SelectItem>)}
          </SelectContent>
        </Select>
        {fieldError("topic")}
      </div>

      <div className="contact-form-field contact-form-field-wide">
        <Label className="contact-form-label" htmlFor="contact-message">How can we help?</Label>
        <Textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="contact-form-control contact-form-message"
        />
        {fieldError("message")}
      </div>

      <div className="contact-honeypot" aria-hidden="true">
        <Label htmlFor="contact-website">Leave this field empty</Label>
        <Input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="contact-form-actions contact-form-field-wide">
        {feedback ? <p className={`contact-form-feedback contact-form-feedback-${feedback.kind}`} role={feedback.kind === "error" ? "alert" : "status"}>{feedback.message}</p> : <span />}
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : <>Send message <ArrowRight aria-hidden="true" /></>}
        </Button>
      </div>
    </form>
  );
}