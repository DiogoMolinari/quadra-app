// Utilitários para a lógica de agendamento da quadra.
// Regras: horários em hora cheia, das 08h às 22h, com no máximo
// 48 horas (= hoje + 2 dias) de antecedência.

export const SLOT_START_HOUR = 7;
export const SLOT_END_HOUR = 21;
export const TIME_ZONE = "America/Sao_Paulo";

export function getToday(): Date {
    const now = new Date();
    const d = new Date(now);
    d.setHours(0, 0, 0, 0);
    return d;
}

/** Lista os 3 dias permitidos: hoje, amanhã e depois de amanhã. */
export function getAllowedDates(): Date[] {
    const today = getToday();
    return [0, 1, 2].map((offset) => {
        const d = new Date(today);
        d.setDate(today.getDate() + offset);
        return d;
    });
}

/** Gera todos os slots horários*/
export function getSlotsForDate(date: Date): Date[] {
    const slots: Date[] = [];
    for (let h = SLOT_START_HOUR; h <= SLOT_END_HOUR; h++) {
        const slot = new Date(date);
        slot.setHours(h, 0, 0, 0);
        slots.push(slot);
    }
    return slots;
}

/** Entende os slots como passado */
export function isSlotPast(slot: Date): boolean {
    return slot.getTime() <= Date.now();
}

/** Formata data longa*/
export function formatDateLong(date: Date | string): string {
    const d = new Date(date);

    return d.toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
    });
}

/** Formata data curta */
export function formatDateShort(date: Date): string {
    return date.toLocaleDateString("pt-BR", {
        weekday: "short",
        day: "2-digit",
        month: "2-digit",
    });
}

/** Formata hora */
export function formatTime(date: Date | string): string {
    const d = new Date(date);

    return d.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
    });
}

/** Verifica se dois horários são da mesma hora */
export function sameHour(a: Date, b: Date): boolean {
    return Math.floor(a.getTime() / 3_600_000) === Math.floor(b.getTime() / 3_600_000);
}

