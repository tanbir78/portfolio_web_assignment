import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function AssignmentNav() {
  return (
    <header className="sticky top-0 z-[80] border-b border-line bg-bg/90 backdrop-blur-xl">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
        <Link href="/" className="font-serif text-xl font-semibold text-fg">Tanbir Hasan Jewel</Link>
        <ul className="flex flex-wrap items-center gap-2 sm:gap-5">
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="rounded-full px-3 py-2 text-sm text-muted transition hover:bg-surface hover:text-fg">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
