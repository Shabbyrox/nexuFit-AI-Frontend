// src/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="border-t border-card-border py-8 text-center text-xs text-foreground-muted">
      <p>© {new Date().getFullYear()} NexusFit AI — Built with Next.js, Tailwind CSS & Spring Boot</p>
    </footer>
  );
}
