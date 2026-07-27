// Componente reutilizável de label para formulários,
// com estilos padrões e suporte às propriedades nativas do HTML.

import React from "react";

type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export function Label({ className, ...props }: LabelProps) {
    return (
        <label
            className={`text-sm font-medium ${className || ""}`}
            {...props}
        />
    );
}