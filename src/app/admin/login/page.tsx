import { redirect } from 'next/navigation';
import { signIn, auth } from '@/lib/auth';

export default async function AdminLoginPage() {
  const session = await auth();
  if (session) {
    redirect('/admin');
  }

  async function handleSubmit(formData: FormData) {
    'use server';
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    await signIn('credentials', { email, password, redirectTo: '/admin' });
  }

  return (
    <form action={handleSubmit} className="mx-auto mt-24 max-w-md space-y-6 rounded-2xl bg-[#1c2733] p-8 shadow-aws">
      <h1 className="text-3xl font-bold text-white">Admin Login</h1>
      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-white">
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
        <label htmlFor="password" className="block text-sm font-semibold text-white">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-accent focus:outline-none"
        />
      </div>
      <button type="submit" className="button-aws w-full">
        Sign In
      </button>
    </form>
  );
}
