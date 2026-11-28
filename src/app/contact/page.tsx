import { AssignmentContactForm } from "@/components/assignment-contact-form";
import { profile } from "@/content/profile";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main id="main" className="mx-auto max-w-5xl px-5 py-14 sm:py-20">
      <p className="text-sm uppercase tracking-[0.2em] text-signal">Get in touch</p>
      <h1 className="mt-3 font-serif text-5xl sm:text-6xl">Let’s start a conversation.</h1>
      <p className="mt-5 max-w-2xl leading-8 text-muted">
        Contact me directly at{" "}
        <a
          className="text-signal underline"
          href={`mailto:${profile.contact.email}`}
        >
          {profile.contact.email}
        </a>.
      </p>
      <div className="mt-10"><AssignmentContactForm /></div>
    </main>
  );
}
