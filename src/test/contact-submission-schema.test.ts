import { describe, expect, it } from "vitest";

import { contactSubmissionSchema } from "@/lib/contact-submission-schema";

const validSubmission = {
  name: "Alex Kimani",
  email: "ALEX@example.com",
  organization: "Example Organization",
  phone: "+254 700 000 000",
  topic: "Website",
  message: "We need a company website for our organization.",
  website: "",
};

describe("contact submission validation", () => {
  it("accepts a complete enquiry and normalizes the email address", () => {
    const result = contactSubmissionSchema.safeParse(validSubmission);

    if (!result.success) throw result.error;
    expect(result.data.email).toBe("alex@example.com");
  });

  it("rejects malformed email addresses", () => {
    const result = contactSubmissionSchema.safeParse({ ...validSubmission, email: "not-an-email" });

    expect(result.success).toBe(false);
  });

  it("rejects topics outside the offered choices", () => {
    const result = contactSubmissionSchema.safeParse({ ...validSubmission, topic: "Unexpected service" });

    expect(result.success).toBe(false);
  });

  it("rejects messages longer than 2,000 characters", () => {
    const result = contactSubmissionSchema.safeParse({ ...validSubmission, message: "m".repeat(2001) });

    expect(result.success).toBe(false);
  });
});