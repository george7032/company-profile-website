import { createServerFn } from "@tanstack/react-start";

import { contactSubmissionSchema } from "@/lib/contact-submission-schema";

export const submitContactSubmission = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.website.trim()) {
      return { submitted: true };
    }

    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];

    if (!url || !key) {
      throw new Error("Contact messages are temporarily unavailable.");
    }

    const { createClient } = await import("@supabase/supabase-js");
    const database = createClient(url, key, {
      auth: {
        autoRefreshToken: false,
        detectSessionInUrl: false,
        persistSession: false,
      },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
            headers.delete("Authorization");
          }
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { error } = await database.from("contact_submissions").insert({
      id: crypto.randomUUID(),
      name: data.name,
      email: data.email,
      organization: data.organization,
      phone: data.phone,
      topic: data.topic,
      message: data.message,
    });

    if (error) {
      throw new Error("Unable to send your message right now. Please try again.");
    }

    return { submitted: true };
  });