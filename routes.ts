// routes.ts


/**
 * Rutas que no requieren ninguna autenticación.
 * Accesibles tanto para visitantes como para usuarios logueados.
 */
export const PUBLIC_ROUTES: string[] = [
    "/",           // Home
    "/api/v1/auth",
];


// Rutas que requieren estar autenticado (cualquier rol: CLIENTE o ADMIN)
// Mueves tus arreglos directamente aquí:
export const PROTECTED_ROUTES = [
    "/configuracion"
];

// Rutas exclusivas para administradores
export const ADMIN_ROUTES = [
    "/api/v1/admin/billboards",
    "/api/v1/admin/categories",
    "/api/v1/admin/landing",
    "/api/v1/admin/orders",
    "/api/v1/admin/products",
    "/api/v1/admin/sections",
    "/api/v1/admin/sizes",
    "/api/v1/auth/settings",
    "/api/v1/admin/products",
    "/api/v1/admin/products",
    "/configuracion",
    "/billboards",
    "/categories",
    "/orders",
    "/sizes",
    "/products",
    "/sections"
];

// Rutas solo para usuarios NO autenticados (invitados)
export const AUTH_ROUTES = [
    "/auth/login",
    "/auth/register",
    "/auth/forgot-password",
    "/auth/new-password",
];

// Rutas API que requieren autenticación
export const PROTECTED_API_ROUTES = [
    "/api/v1/user",
    "/api/v1/checkout",
    "/api/v1/addresses",
    "api/v1/auth/settings-user",
    "api/v1/auth/users",
    "api/v1/orders/my-orders",
    "api/v1/orders/",
];

export const API_AUTH_PREFIX = "/api/v1/auth";