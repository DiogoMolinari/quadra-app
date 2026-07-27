// Componente reutilizável de textarea para formulários,
// com estilos padrões e suporte às propriedades nativas do HTML.

import React from "react";

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className, ...props }: TextareaProps) {
    return (
        <textarea
            className={`w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary ${className || ""}`}
            {...props}
        />
    );
}