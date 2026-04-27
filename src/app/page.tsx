import RegistrationForm from "@/components/RegistrationForm";

export default function Home() {
  return (
    <main className="container">
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 className="title">Allegro Summer Camp</h1>
        <p className="subtitle" style={{ border: 'none', color: 'var(--text-muted)' }}>
          Session 2026 Registration
        </p>
      </div>
      
      <RegistrationForm />
      
      <footer style={{ marginTop: "3rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.875rem" }}>
        &copy; {new Date().getFullYear()} St. Michael the Archangel Catholic School &amp; Allegro Summer Camp.<br/>
        All rights reserved. Securely powered by SignNow Integration.
      </footer>
    </main>
  );
}
