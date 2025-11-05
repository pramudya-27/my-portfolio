import dynamic from 'next/dynamic';
import { PageTransition } from '@/components/PageTransition';

const DynamicMap = dynamic(() => import('@/components/MapWithLocation'), { ssr: false });

export const metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="mx-auto flex max-w-6xl flex-col gap-16 px-6">
        <header className="space-y-4 text-center md:text-left">
          <h1 className="section-title">Let&apos;s Collaborate</h1>
          <p className="section-subtitle">
            I partner with teams to design automation platforms, infrastructure as code, and cloud-native architectures.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-2">
          <form
            action="https://formspree.io/f/mayvlvdn"
            method="POST"
            className="card-aws space-y-6 p-8"
          >
            <div>
              <label className="block text-sm font-semibold text-white" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-accent focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-white" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-accent focus:outline-none"
              />
            </div>
            <button type="submit" className="button-aws w-full">Send Message</button>
          </form>

          <div className="space-y-8">
            <div className="card-aws space-y-4 p-8">
              <h2 className="text-2xl font-semibold text-white">Direct Contact</h2>
              <ul className="space-y-2 text-white/70">
                <li>Email: <a href="mailto:hello@daimyo713.dev" className="text-accent">hello@daimyo713.dev</a></li>
                <li>LinkedIn: <a href="https://www.linkedin.com" className="text-accent">linkedin.com/in/daimyo713</a></li>
                <li>GitHub: <a href="https://github.com/daimyo713" className="text-accent">github.com/daimyo713</a></li>
              </ul>
            </div>
            <div className="card-aws p-4">
              <DynamicMap />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
