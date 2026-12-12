import LoginForm from "@/components/admin/LoginForm";

export default function AdminLoginPage() {
  return (
    <div className="admin-shell admin-login-shell">
      <div className="admin-card admin-login-card">
        <h1 className="admin-login-title">Admin sign in</h1>
        <p className="admin-muted">Credentials for the CMS.</p>
        <LoginForm />
      </div>
    </div>
  );
}
