import { Outlet, Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Circle, Star } from "./CollageElements";

export function Layout() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { path: "/", label: "Inicio" },
    { path: "/work", label: "Trabajos" },
    { path: "/process", label: "Proceso" },
    { path: "/about", label: "Sobre Mí" },
    { path: "/contact", label: "Contacto" },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-cream)]" style={{ fontFamily: 'var(--font-body)' }}>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[var(--color-cream)]/95 backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-6 flex items-center justify-between relative">
          <Link to="/" className="relative group">
            <h1
              className="text-2xl md:text-3xl m-0 italic"
              style={{ fontFamily: 'var(--font-heading)', fontWeight: 400 }}
            >
              Mayra Chinni
            </h1>
            <motion.div
              className="absolute -bottom-1 left-0 h-[2px] bg-[var(--color-terracotta)]"
              initial={{ width: 0 }}
              whileHover={{ width: '100%' }}
              transition={{ duration: 0.3 }}
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[13px] tracking-[0.15em] uppercase transition-all duration-300 relative ${
                  location.pathname === link.path
                    ? "opacity-100"
                    : "opacity-60 hover:opacity-100"
                }`}
                style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
              >
                {link.label}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[var(--color-terracotta)]"
                    initial={false}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-[13px] tracking-[0.15em] uppercase"
            style={{ fontFamily: 'var(--font-body)', fontWeight: 500 }}
          >
            {isMenuOpen ? "Cerrar" : "Menú"}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[var(--color-cream)] z-40 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className="text-4xl italic block"
                    style={{ fontFamily: 'var(--font-heading)', fontWeight: 400 }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <Circle className="top-1/4 right-12" color="var(--color-terracotta)" size={80} blur />
            <Star className="bottom-1/3 left-12" color="var(--color-olive)" size={60} />
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-20">
        <Outlet />
      </main>

      <footer className="bg-[var(--color-cream)] border-t-2 border-[var(--color-terracotta)]/20 py-16 px-6 lg:px-12 relative overflow-hidden">
        <Circle className="-top-20 -right-20" color="var(--color-sage)" size={200} blur />
        <Circle className="-bottom-10 left-10" color="var(--color-olive)" size={150} blur />

        <div className="max-w-[1600px] mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3
                className="text-xl mb-4 italic"
                style={{ fontFamily: 'var(--font-heading)', fontWeight: 400 }}
              >
                Mayra Chinni
              </h3>
              <p
                className="text-[14px] leading-relaxed opacity-70"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}
              >
                Diseñadora de moda contemporánea explorando la intersección entre innovación textil y siluetas atemporales.
              </p>
            </div>
            <div>
              <h3
                className="text-[12px] tracking-[0.2em] uppercase mb-4 opacity-50"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
              >
                Conecta
              </h3>
              <div className="flex flex-col gap-2">
                <a
                  href="mailto:hola@mayrachinni.com"
                  className="text-[14px] opacity-70 hover:opacity-100 hover:text-[var(--color-terracotta)] transition-all"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}
                >
                  hola@mayrachinni.com
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] opacity-70 hover:opacity-100 hover:text-[var(--color-terracotta)] transition-all"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}
                >
                  Instagram
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[14px] opacity-70 hover:opacity-100 hover:text-[var(--color-terracotta)] transition-all"
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}
                >
                  LinkedIn
                </a>
              </div>
            </div>
            <div>
              <h3
                className="text-[12px] tracking-[0.2em] uppercase mb-4 opacity-50"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 600 }}
              >
                Ubicación
              </h3>
              <p
                className="text-[14px] opacity-70"
                style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}
              >
                Buenos Aires, Argentina
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-black/10 text-center">
            <p
              className="text-[11px] tracking-[0.15em] uppercase opacity-40"
              style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}
            >
              © 2026 Mayra Chinni — Diseño & Código
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
