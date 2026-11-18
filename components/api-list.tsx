import { useOrigin } from "@/hooks/use-origin";
import { useParams } from "next/navigation";

import { ApiAlert } from "./api-alert";


interface ApiListProps {
    entityName: string;
    entityIdName: string;
}

export const ApiList = ({ entityName, entityIdName }: ApiListProps) => {
    const origin = useOrigin();
    const baseUrl = `${origin}/api/v1/admin`;

    return (
        <div>
            <ApiAlert
                title="GET"
                description={`${baseUrl}/catalog/${entityName}`}
                variant="public"
            />
            <ApiAlert
                title="GET"
                description={`${baseUrl}/catalog/${entityName}/{${entityIdName}}`}
                variant="public"
            />
            <ApiAlert
                title="POST"
                description={`${baseUrl}/${entityName}`}
                variant="public"
            />
            <ApiAlert
                title="PATCH"
                description={`${baseUrl}/${entityName}/{${entityIdName}}`}
                variant="public"
            />
            <ApiAlert
                title="PUT"
                description={`${baseUrl}/landing/${entityName}`}
                variant="public"
            />
            <ApiAlert
                title="PATCH"
                description={`${baseUrl}/landing/${entityName}/{${entityIdName}}`}
                variant="public"
            />
        </div>
    )
}

// /api/v1/admin/landing/categories