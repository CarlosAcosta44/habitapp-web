"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Menu, Smartphone, X } from "lucide-react";

const MOBILE_REPO_URL = "https://github.com/CarlosAcosta44/habitapp-mobile";

export function LandingNavbar({ isAuthenticated = false }: Readonly<{ isAuthenticated?: boolean }>) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6"
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-[#0d1021]/80 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-3">
          {/* Marca */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-400/30 flex items-center justify-center p-1.5 group-hover:scale-105 transition-transform">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-habitapp.png"
                alt="HabitApp"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-2xl font-extrabold text-white tracking-tight">
              Habit<span className="text-indigo-400">App</span>
            </span>
          </Link>

          {/* Enlaces centrales en píldora */}
          <div className="hidden md:flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/10 p-1">
            <button
              type="button"
              onClick={() => scrollTo("funcionalidades")}
              className="px-4 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              Funcionalidades
            </button>
            <button
              type="button"
              onClick={() => scrollTo("nosotros")}
              className="px-4 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              Comunidad
            </button>
            <a
              href={MOBILE_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-indigo-300 hover:text-white hover:bg-indigo-500/20 transition-all"
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>App Móvil</span>
            </a>
          </div>

          {/* Acciones derecha */}
          <div className="hidden md:flex items-center gap-3">
            {!isAuthenticated && (
              <Link
                href="/register"
                className="px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
              >
                Crear cuenta
              </Link>
            )}
            <Link
              href={isAuthenticated ? "/habitos" : "/login"}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold tracking-wide transition-all shadow-lg shadow-indigo-500/25 active:scale-95"
            >
              <span>{isAuthenticated ? "Ir al Dashboard" : "Iniciar sesión"}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </Link>
          </div>

          {/* Botón menú móvil */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Menú desplegable móvil */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 px-4 py-4 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => scrollTo("funcionalidades")}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
            >
              Funcionalidades
            </button>
            <button
              type="button"
              onClick={() => scrollTo("nosotros")}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-semibold text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
            >
              Comunidad
            </button>
            <a
              href={MOBILE_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold text-indigo-300 hover:bg-indigo-500/15 transition-colors"
            >
              <Smartphone className="w-4 h-4" aria-hidden="true" />
              <span>Descargar App (GitHub)</span>
            </a>
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              {!isAuthenticated && (
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold text-slate-200"
                >
                  Crear cuenta
                </Link>
              )}
              <Link
                href={isAuthenticated ? "/habitos" : "/login"}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-bold text-white"
              >
                {isAuthenticated ? "Ir al Dashboard" : "Iniciar sesión"}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </motion.header>
  );
}
