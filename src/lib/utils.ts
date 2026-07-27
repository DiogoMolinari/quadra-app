// Função auxiliar para combinar classes CSS,
// removendo valores vazios ou inválidos.

export function cn(...classes: (string | boolean | undefined)[]) {
    return classes.filter(Boolean).join(" ");
}