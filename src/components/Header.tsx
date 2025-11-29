import { Button } from "@/components/ui/button";
import { Scale, ExternalLink, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === "/auth";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
          <div className="rounded-full bg-primary/10 p-2">
            <Scale className="h-5 w-5 text-primary" />
          </div>
          <span className="hidden font-semibold text-foreground sm:inline-block">
            IC Awareness
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            to="/articles"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Articles
          </Link>
          <Link
            to="/books"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Books
          </Link>
          <a
            href="https://legislative.gov.in/constitution-of-india/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Official Constitution
            <ExternalLink className="h-3 w-3" />
          </a>
        </nav>

        {/* Auth Buttons */}
        <div className="flex items-center gap-2">
          {!isAuthPage && (
            <Link to="/auth">
              <Button variant="outline" size="sm" className="gap-2">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Sign In</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
