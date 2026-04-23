import AuthPageShell from '@/components/auth/authPageShell';
import LoginForm from '@/components/auth/loginForm';

export default function LoginPage() {
  return (
    <AuthPageShell
      title="Inicia sesión"
      description="Accede a tu panel para administrar pedidos, productos y movimientos en tiempo real."
      footerText="¿Aún no tienes cuenta?"
      footerLinkHref="/register"
      footerLinkLabel="Crea una aquí"
    >
      <LoginForm />
    </AuthPageShell>
  );
}
