import Image from "next/image";
import Link from "next/link";
import { projects } from "@/content/projects";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <main id="main" className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <p className="text-sm uppercase tracking-[0.2em] text-signal">Selected work</p>
      <h1 className="mt-3 font-serif text-5xl sm:text-6xl">Projects & experiments.</h1>
      <p className="mt-5 max-w-2xl leading-8 text-muted">A selection of applications and experiments built while learning, exploring ideas, and solving practical problems.</p>
      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((project) => <li key={project.slug} className="overflow-hidden rounded-3xl border border-line bg-surface/60">
          <div className="relative aspect-[16/9] bg-surface"><Image src={project.image.src} alt={project.image.alt} fill className="object-cover" /></div>
          <div className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="font-serif text-2xl">{project.name}</h2><span className="rounded-full border border-line px-3 py-1 text-xs text-muted">{project.status}</span></div>
            <p className="mt-3 leading-7 text-muted">{project.summary}</p>
            <p className="mt-4 text-sm text-muted"><strong className="text-fg">Technology:</strong> {project.stack.join(", ")}</p>
            {project.links.live ? <Link href={project.links.live} target="_blank" rel="noreferrer" className="mt-5 inline-flex text-sm font-medium text-signal underline underline-offset-4">Visit live project ↗</Link> : null}
          </div>
        </li>)}
      </ul>
    </main>
  );
}
