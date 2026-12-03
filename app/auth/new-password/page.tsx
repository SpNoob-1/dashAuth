"use client";

import { NewPasswordForm } from "@/components/auth/new-password-form";
import { Suspense } from "react";
const NewPasswordPage = () => {
    return (
        <Suspense fallback={<div className="text-center text-sm text-muted-foreground">Cargando...</div>}>
            <NewPasswordForm />
        </Suspense>
    )
}

export default NewPasswordPage;