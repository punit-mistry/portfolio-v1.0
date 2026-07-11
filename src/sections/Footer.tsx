import { ArrowUp } from "lucide-react";
import { useLocation } from "react-router";

interface FooterProps {
  onNavigate: (target: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleBackToTop = () => {
    if (isHome) {
      onNavigate('#hero');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      className="relative w-full"
      style={{
        padding: "80px 24px",
        borderTop: "1px solid hsl(var(--border))",
      }}
    >
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <span
          className="font-mono text-sm"
          style={{ color: "hsl(var(--muted-foreground))" }}
        >
          &copy; {new Date().getFullYear()} Punit Mistry
        </span>

        <button
          onClick={handleBackToTop}
          className="flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 btn-back-top md:hidden"
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>

        <span
          className="font-mono text-sm"
          style={{ color: "hsl(var(--muted-foreground))" }}
        >
          React &middot; TypeScript &middot; Node.js &middot; Full Stack Developer
        </span>

        <button
          onClick={handleBackToTop}
          className="hidden md:flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 btn-back-top"
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
}
