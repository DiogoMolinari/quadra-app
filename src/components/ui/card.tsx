// Componentes de card para organizar conteúdo em blocos visuais.

import React from "react";

type DivProps = React.HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: DivProps) {
    return (
        <div
            className={`rounded-xl border bg-white shadow-sm ${className || ""}`}
            {...props}
        />
    );
}

export function CardContent({ className, ...props }: DivProps) {
    return (
        <div
            className={`p-4 ${className || ""}`}
            {...props}
        />
    );
}