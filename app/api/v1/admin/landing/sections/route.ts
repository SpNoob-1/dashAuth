import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/index";
import { landingSecciones } from "@/lib/db/schema";
import { getCurrentUser } from "@/lib/auth";
import { sectionSchemaReorden } from "@/schemas";
import { revalidateTag } from "next/cache";

export async function PUT(req: Request) {
    try {
        const body = await req.json();
        const validation = sectionSchemaReorden.safeParse(body);
        const user = await getCurrentUser();


        if (!user) {
            return NextResponse.json({ error: "No autorizado" }, { status: 401 });
        }

        if (user.rol !== "ADMIN") {
            return NextResponse.json({ error: "Acceso denegado" }, { status: 403 });
        }

        if (!validation.success) {
            return NextResponse.json(
                {
                    error: "Datos inválidos para reordenar",
                    details: validation.error.flatten((issue) => issue.message).fieldErrors,
                },
                { status: 400 }
            );
        }

        const { items } = validation.data;

        // 4. SOPORTE TRANSACCIONAL SQL 
        await db.transaction(async (tx) => {
            for (const item of items) {
                await tx
                    .update(landingSecciones)
                    .set({ order: item.order })
                    .where(eq(landingSecciones.id, item.id));
            }
        });

        revalidateTag("sections", { expire: 0 });
        return NextResponse.json(
            { success: "Section reordenada correctamente." },
            { status: 200 }
        );

    } catch (error) {
        console.error("[SECTION_REORDER_ERROR]", error);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}