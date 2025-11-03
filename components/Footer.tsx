import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-light)] border-t border-[var(--color-accent)]/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo showSubtitle={true} className="items-center md:items-start" />
          <p className="text-sm text-[var(--color-secondary)] text-center md:text-right">
            © 2025 Fractal Arquitectura. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
