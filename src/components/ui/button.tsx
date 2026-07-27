// Botão reutilizável com variantes e tamanhos.

import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "default" | "outline" | "ghost";
    size?: "default" | "icon";
};

export function Button({
    className,
    variant = "default",
    size = "default",
    ...props
}: ButtonProps) {
    const variantClass =
        variant === "outline"
            ? "border border-gray-300 bg-transparent text-foreground hover:bg-gray-100"
            : variant === "ghost"
                ? "bg-transparent hover:bg-gray-100"
                : "bg-primary text-white hover:opacity-90";

    const sizeClass =
        size === "icon"
            ? "h-10 w-10 p-0 flex items-center justify-center"
            : "px-4 py-2";

    return (
        <button
            className={`rounded-lg font-medium transition ${sizeClass} ${variantClass} ${className || ""}`}
            {...props}
        />
    );
}