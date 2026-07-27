// Rota raiz da aplicação.

import { Outlet, createRootRoute } from "@tanstack/react-router";

export const Route = createRootRoute({
    component: () => <Outlet />,
});