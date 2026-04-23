import Link from 'next/link';

import RegisterForm from '@/components/auth/registerForm';

export default function RegisterPage() {
  return (
    <section className="space-y-4">
      <RegisterForm />
      <p>
        Already have an account? <Link className="underline" href="/login">Sign in</Link>
      </p>
    </section>
  );
}
