import AuthPageShell from '@/components/auth/authPageShell';
import RegisterForm from '@/components/auth/registerForm';

export default function RegisterPage() {
  return (
    <AuthPageShell
      title="Crea tu cuenta"
      description="Completa tus datos para empezar a gestionar tu operación desde Boxful."
      footerText="¿Ya tienes cuenta?"
      footerLinkHref="/login"
      footerLinkLabel="Inicia sesión"
    >
      <RegisterForm />
    </AuthPageShell>
  );
}
