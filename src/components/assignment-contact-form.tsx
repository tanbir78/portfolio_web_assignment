
"use client";

import Script from "next/script";
import { FormEvent, useState } from "react";

declare global {
  interface Window {
    jQuery?: {
      ajax: (options: {
        url: string;
        method: string;
        dataType: string;
        success: (data: {
          updates: { title: string; detail: string }[];
        }) => void;
        error: () => void;
      }) => void;
    };
  }
}

export function AssignmentContactForm() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [updates, setUpdates] = useState<
    { title: string; detail: string }[]
  >([]);
  const [updatesStatus, setUpdatesStatus] = useState(
    "Load the latest updates using jQuery AJAX."
  );

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Save the form reference before the asynchronous request.
    const formElement = event.currentTarget;

    setLoading(true);
    setStatus("");

    const form = new FormData(formElement);
    const payload = Object.fromEntries(form.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Submission failed.");
      }

      setStatus(result.message);

      // Reset using the saved form reference.
      formElement.reset();
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  function loadUpdates() {
    if (!window.jQuery) {
      setUpdatesStatus(
        "jQuery is still loading. Please try again in a moment."
      );
      return;
    }

    setUpdatesStatus("Loading updates…");

    window.jQuery.ajax({
      url: "/api/updates",
      method: "GET",
      dataType: "json",

      success: (data) => {
        setUpdates(data.updates);
        setUpdatesStatus(
          "Updates loaded successfully with jQuery AJAX."
        );
      },

      error: () => {
        setUpdatesStatus(
          "Could not load updates. Please try again."
        );
      },
    });
  }

  const fieldClass =
    "mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm text-fg outline-none transition focus:border-signal";

  return (
    <>
      <Script
        src="https://code.jquery.com/jquery-3.7.1.min.js"
        strategy="afterInteractive"
      />

      <form
        onSubmit={submit}
        className="grid gap-5 rounded-3xl border border-line bg-surface/50 p-6 sm:p-8"
      >
        <div>
          <label htmlFor="name" className="text-sm font-medium">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            minLength={2}
            className={fieldClass}
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={fieldClass}
            placeholder="you@example.com"
          />
        </div>

        <fieldset>
          <legend className="text-sm font-medium">
            Reason for contact
          </legend>

          <div className="mt-3 flex flex-wrap gap-5 text-sm text-muted">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="reason"
                value="Job opportunity"
                required
              />
              Job opportunity
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="reason"
                value="Project collaboration"
              />
              Project collaboration
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="reason"
                value="Other"
              />
              Other
            </label>
          </div>
        </fieldset>

        <div>
          <label htmlFor="interest" className="text-sm font-medium">
            Topic
          </label>

          <select
            id="interest"
            name="interest"
            required
            className={fieldClass}
          >
            <option value="">Select a topic</option>
            <option>Web development</option>
            <option>Competitive programming</option>
            <option>Academic discussion</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="text-sm font-medium">
            Message
          </label>

          <textarea
            id="message"
            name="message"
            required
            minLength={10}
            rows={5}
            className={fieldClass}
            placeholder="Write your message..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-fit rounded-full bg-fg px-6 py-3 text-sm font-semibold text-bg transition hover:opacity-80 disabled:opacity-50"
        >
          {loading ? "Submitting…" : "Submit message"}
        </button>

        {status && (
          <p
            role="status"
            aria-live="polite"
            className="text-sm text-signal"
          >
            {status}
          </p>
        )}
      </form>
    </>
  );
}
