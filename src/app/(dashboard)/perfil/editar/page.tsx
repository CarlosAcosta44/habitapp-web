import { requireUserStrict as requireUser } from "@/lib/auth/require-user";
import { ReportesService } from "@/services/reportes.service";
import { EditProfileForm } from "@/components/perfil/EditProfileForm";
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";

export const metadata = {
  title: "Editar Perfil | HabitApp",
  description: "Actualiza tu información personal, foto de perfil y configuración de seguridad.",
};

export default async function EditarPerfilPage() {
  const user = await requireUser();
  const reportesService = new ReportesService();
  const reportesRes = await reportesService.getEstadisticas(user.id, "month");

  const profile = {
    nombre: user.nombre || "",
    apellido: user.apellido || "",
    fotoperfil: (user as any).fotoperfil || null,
    telefono: (user as any).telefono || null,
    genero: (user as any).genero || null,
    fechanacimiento: (user as any).fechanacimiento || null,
  };

  const racha = reportesRes?.success && reportesRes.data
    ? reportesRes.data.racha_actual ?? 0
    : (user as any).rachaActual ?? 0;

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto space-y-7 pb-16">
      {/* ── Breadcrumb & Header ── */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs font-semibold tracking-wide uppercase">
          <Link href="/perfil" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Mi Cuenta
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <Link href="/perfil" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            Perfil de Usuario
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-blue-600 dark:text-blue-400 font-bold">Editar Perfil</span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Editar Perfil
            </h1>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-1">
              Actualiza tu información personal, foto de perfil y configuración de seguridad.
            </p>
          </div>
          <Link
            href="/perfil"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold border border-slate-200/80 dark:border-slate-800 shadow-xs hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group"
          >
            <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
            <span>Volver al perfil</span>
          </Link>
        </div>
      </div>

      {/* ── Formulario Completo ── */}
      <EditProfileForm
        profile={profile}
        email={user.email}
        racha={racha}
      />
    </div>
  );
}
