"use client"

import VerificationForm from "@/components/auth/verification-form";
import { Suspense } from "react";

export default function VerificationPage() {
    return (
        <Suspense fallback={<div className="text-center text-sm text-muted-foreground">Cargando...</div>}>
            <VerificationForm />
        </Suspense>
    );
}
