// Componente de modal reutilizável com controle de abertura e estrutura interna.

import React from "react";

type DivProps = React.HTMLAttributes<HTMLDivElement>;

export function Dialog({
    children,
    open,
    onOpenChange,
}: DivProps & {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}) {
    if (!open) return null;

    return (
        <div
            className="fixed inset-0 flex items-center justify-center bg-black/50"
            onClick={() => onOpenChange?.(false)}
        >
            <div onClick={(e) => e.stopPropagation()}>
                {children}
            </div>
        </div>
    );
}

export function DialogContent({ children, className, ...props }: DivProps) {
    return (
        <div
            className={`bg-white p-6 rounded-xl shadow-lg w-full max-w-md ${className || ""}`}
            {...props}
        >
            {children}
        </div>
    );
}

export function DialogHeader({ children, className, ...props }: DivProps) {
    return (
        <div className={`mb-4 ${className || ""}`} {...props}>
            {children}
        </div>
    );
}

export function DialogTitle({
    children,
    className,
    ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h2 className={`text-xl font-bold ${className || ""}`} {...props}>
            {children}
        </h2>
    );
}

export function DialogDescription({
    children,
    className,
    ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
    return (
        <p className={`text-sm text-gray-500 ${className || ""}`} {...props}>
            {children}
        </p>
    );
}

export function DialogFooter({ children, className, ...props }: DivProps) {
    return (
        <div
            className={`mt-4 flex justify-end gap-2 ${className || ""}`}
            {...props}
        >
            {children}
        </div>
    );
}