import Link from 'next/link';

const links = [
  { href: 'https://github.com/daimyo713', label: 'GitHub' },
  { href: 'https://www.linkedin.com', label: 'LinkedIn' },
  { href: 'mailto:hello@daimyo713.dev', label: 'Email' }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1c2733]/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-8 text-center md:flex-row md:justify-between md:text-left">
        <p className="text-white/70 text-sm">© {new Date().getFullYear()} Daimyo713. Empowering automation and cloud excellence.</p>
        <div className="flex gap-4 text-sm">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="text-white/70 hover:text-accent">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
