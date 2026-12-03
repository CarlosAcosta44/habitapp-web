import { redirect } from "next/navigation";
import { requireUserStrict } from "@/lib/auth/require-user";
import { CompleteProfileForm } from "@/components/auth/CompleteProfileForm";

export const metadata = {
  title: "Completar Perfil | HabitApp",
  description: "Completa tus datos básicos para comenzar a usar HabitApp.",
};

export default async function CompletarPerfilPage() {
  const user = await requireUserStrict();

  if (user.genero && user.fechanacimiento) {
    redirect("/habitos");
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f8f9fc] dark:bg-[#0b0e17] px-4 py-12">
      <CompleteProfileForm />
    </main>
  );
}

