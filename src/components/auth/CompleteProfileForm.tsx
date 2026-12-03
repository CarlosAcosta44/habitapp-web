"use client";

import { useActionState } from "react";
import { completeProfileAction, type PerfilActionState } from "@/actions/perfil.actions";
import { logoutAction } from "@/actions/auth.actions";

const initialState: PerfilActionState | null = null;

export function CompleteProfileForm() {
  const [state, formAction, isPending] = useActionState(
    completeProfileAction,
    initialState
  );

  return (
    <div className="w-full max-w-md mx-auto bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-slate-800 rounded-3xl p-8 shadow-xl">
      <div className="flex flex-col items-center text-center mb-6">
        <div className="w-14 h-14 rounded-2xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center mb-4">
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-7 h-7"
          >
            <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
          </svg>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          ¡Casi terminamos!
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
          Para brindarte una mejor experiencia, necesitamos un par de datos más.
        </p>
      </div>

      {state && !state.success && (
        <div className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
          {state.message}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <div>
          <label
            htmlFor="genero"
            className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
          >
            Género
          </label>
          <select
            id="genero"
            name="genero"
            required
            defaultValue=""
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="" disabled>
              Selecciona tu género
            </option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
            <option value="Otro">Otro</option>
            <option value="Prefiero no decir">Prefiero no decir</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="fechanacimiento"
            className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
          >
            Fecha de Nacimiento
          </label>
          <input
            id="fechanacimiento"
            name="fechanacimiento"
            type="date"
            required
            max={new Date().toISOString().split("T")[0]}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full mt-2 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-bold py-3.5 text-sm transition-colors cursor-pointer"
        >
          {isPending ? "Guardando..." : "Continuar al Inicio"}
        </button>
      </form>

      <form action={logoutAction} className="mt-4 text-center">
        <button
          type="submit"
          className="text-xs font-medium text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors cursor-pointer"
        >
          Cancelar y cerrar sesión
        </button>
      </form>
    </div>
  );
}

