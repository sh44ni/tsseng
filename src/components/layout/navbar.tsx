"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { motion } from "framer-motion";
import { Menu, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { key: "home", href: "/" as const },
  { key: "about", href: "/about" as const },
  { key: "services", href: "/services" as const },
  { key: "projects", href: "/projects" as const },
  { key: "contact", href: "/contact" as const },
];

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);
      setIsVisible(currentScrollY < lastScrollY || currentScrollY < 100);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const switchLocale = (locale: "en" | "ur") => {
    router.replace(pathname, { locale });
  };

  // Determine if we're on a page with a dark hero (homepage)
  const isHomePage = pathname === "/" || pathname === "";

  // Show light logo when over the dark hero (unscrolled on homepage)
  // Show dark logo when scrolled or on non-hero pages
  const showLightLogo = isHomePage && !isScrolled;

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ duration: 0.3 }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isScrolled
          ? "glass"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo — switches between light/dark variants */}
          <Link href="/" className="flex items-center shrink-0">
            <img
              src={showLightLogo ? "/logo-light.svg" : "/logo-dark.svg"}
              alt="TSS Engineering"
              className="h-8 sm:h-9 w-auto transition-opacity duration-300"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || 
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.key}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-200",
                    "hover:text-orange",
                    isActive
                      ? "text-orange underline underline-offset-8 decoration-2"
                      : showLightLogo
                        ? "text-white/80"
                        : "text-foreground/70"
                  )}
                >
                  {t(link.key)}
                </Link>
              );
            })}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            {/* Language switcher */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "h-9 w-9 transition-colors",
                    showLightLogo
                      ? "text-white/80 hover:text-white hover:bg-white/10"
                      : "text-foreground/70 hover:text-foreground"
                  )}
                  aria-label={t("language")}
                >
                  <Globe className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => switchLocale("en")}>
                  🇬🇧 English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => switchLocale("ur")}>
                  🇵🇰 اردو
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Get a Quote button */}
            <Link href="/contact" className="hidden sm:block">
              <Button
                size="sm"
                className="bg-orange hover:bg-orange-dark text-white font-semibold uppercase text-xs tracking-wider"
              >
                {t("getQuote")}
              </Button>
            </Link>

            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "h-9 w-9",
                    showLightLogo ? "text-white hover:bg-white/10" : ""
                  )}
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white border-border">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <div className="flex flex-col gap-6 pt-8">
                  <Link href="/" className="flex items-center px-4" onClick={() => setMobileOpen(false)}>
                    <img src="/logo-dark.svg" alt="TSS Engineering" className="h-8 w-auto" />
                  </Link>
                  <div className="flex flex-col gap-1">
                    {navLinks.map((link) => {
                      const isActive = pathname === link.href ||
                        (link.href !== "/" && pathname.startsWith(link.href));
                      return (
                        <Link
                          key={link.key}
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "px-4 py-3 text-sm font-semibold uppercase tracking-[0.15em] transition-colors",
                            "hover:bg-accent rounded-md",
                            isActive ? "text-orange" : "text-foreground/70"
                          )}
                        >
                          {t(link.key)}
                        </Link>
                      );
                    })}
                  </div>
                  <div className="px-4">
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>
                      <Button className="w-full bg-orange hover:bg-orange-dark text-white font-semibold uppercase text-xs tracking-wider">
                        {t("getQuote")}
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
