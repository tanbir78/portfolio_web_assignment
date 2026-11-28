import Image from "next/image";
import { profile } from "@/content/profile";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main id="main" className="mx-auto max-w-5xl px-5 py-14 sm:py-20">
      <p className="text-sm uppercase tracking-[0.2em] text-signal">About me</p>
      <h1 className="mt-3 font-serif text-5xl sm:text-6xl">A little about my journey.</h1>
      <div className="mt-10 grid gap-10 md:grid-cols-[220px_1fr]">
        <Image src={profile.photo.full} alt={profile.photo.alt} width={220} height={220} className="h-56 w-56 rounded-3xl object-cover ring-1 ring-line" />
        <div className="space-y-4 text-muted">
          {profile.about.map((paragraph) => <p key={paragraph} className="leading-8">{paragraph}</p>)}
        </div>
      </div>
      <section className="mt-16">
        <h2 className="font-serif text-3xl">Education</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead className="bg-surface text-fg"><tr><th className="p-4">Qualification</th><th className="p-4">Institution</th><th className="p-4">Result / Status</th></tr></thead>
            <tbody>{profile.education.map((item) => <tr key={item.institution} className="border-t border-line"><td className="p-4">{item.qualification}</td><td className="p-4">{item.institution}</td><td className="p-4">{item.result}</td></tr>)}</tbody>
          </table>
        </div>
      </section>
      <section className="mt-14">
        <h2 className="font-serif text-3xl">Technical skills</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">{profile.techStack.map((group) => <li key={group.group} className="rounded-2xl border border-line bg-surface/60 p-5"><h3 className="font-semibold text-fg">{group.group}</h3><p className="mt-2 text-sm leading-7 text-muted">{group.items.join(" · ")}</p></li>)}</ul>
      </section>
    </main>
  );
}
