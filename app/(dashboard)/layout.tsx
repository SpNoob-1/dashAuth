import { redirect } from "next/navigation";
import { Sidebar } from "@/components/sidebar";
import { getCurrentUser } from "@/lib/auth";
import { Toaster } from "sonner";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const user = await getCurrentUser();

    if (!user) {
        redirect("/auth/register");
    }

    if (user.rol !== "ADMIN") {
        redirect("/auth/loguin")
    }

    return (
        <>
            <div className="flex flex-row ">
                <Sidebar />
                <div className="flex w-full items-center justify-center ">
                    <Toaster richColors position="top-center" duration={3000} />
                    {children}
                </div>
            </div>
        </>
    );
}