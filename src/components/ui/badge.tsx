// Badge visual com variações de estilo (default, secondary, outline).

import React from "react";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
    variant?: "default" | "secondary" | "outline";
};

export function Badge({
    className,
    variant = "default",
    ...props
}: BadgeProps) {
    const variantClass =
        variant === "outline"
            ? "border border-gray-300 bg-transparent"
            : variant === "secondary"
                ? "bg-gray-100 text-gray-700"
                : "bg-primary text-white";

    return (
        <span
            className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${variantClass} ${className || ""}`}
            {...props}
        />
    );
}