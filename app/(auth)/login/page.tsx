import Link from 'next/link';

import LoginForm from '@/components/auth/loginForm';

export default function LoginPage() {
  return (
    <section className="space-y-4">
      <LoginForm />
      <p>
        No account yet? <Link className="underline" href="/register">Create one</Link>
      </p>
    </section>
  );
}
