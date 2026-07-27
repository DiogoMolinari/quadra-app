// Componente de modal de confirmação (AlertDialog) com controle externo de abertura.

import React from "react";

type DivProps = React.HTMLAttributes<HTMLDivElement>;

export function AlertDialog({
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

export function AlertDialogContent({ className, ...props }: DivProps) {
    return (
        <div
            className={`bg-white p-6 rounded-xl shadow-lg w-full max-w-md ${className || ""}`}
            {...props}
        />
    );
}

export function AlertDialogHeader({ className, ...props }: DivProps) {
    return <div className={`mb-4 ${className || ""}`} {...props} />;
}

export function AlertDialogTitle({
    className,
    ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h2 className={`text-lg font-bold ${className || ""}`} {...props} />
    );
}

export function AlertDialogDescription({
    className,
    ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
    return (
        <p className={`text-sm text-gray-500 ${className || ""}`} {...props} />
    );
}

export function AlertDialogFooter({ className, ...props }: DivProps) {
    return (
        <div
            className={`mt-4 flex justify-end gap-2 ${className || ""}`}
            {...props}
        />
    );
}
export function AlertDialogAction({
    className,
    ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            className={`px-4 py-2 rounded-lg bg-red-500 text-white font-medium hover:opacity-90 ${className || ""}`}
            {...props}
        />
    );
}

export function AlertDialogCancel({
    className,
    ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button
            className={`px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 ${className || ""}`}
            {...props}
        />
    );
}