// Exibe os horários do dia, bloqueando os já reservados ou passados.

import { getSlotsForDate, isSlotPast, formatTime, sameHour } from "../../lib/booking-utils";
import { cn } from "../../lib/utils";
import type { Booking } from "../../hooks/use-bookings";

interface Props {
    date: Date;
    bookings: Booking[];
    onPick: (slot: Date) => void;
}

export function TimeSlots({ date, bookings, onPick }: Props) {
    const slots = getSlotsForDate(date);

    return (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 mt-3 max-w-2xl mx-auto">
            {slots.map((slot) => {

                // Verifica estado do horário
                const past = isSlotPast(slot); // já passou
                const taken = bookings.some((b) => sameHour(new Date(b.start_time), slot)); // já reservado
                const disabled = past || taken; // bloqueia se qualquer um for true

                return (
                    <button
                        key={slot.toISOString()}
                        disabled={disabled}
                        onClick={() => onPick(slot)}
                        className={cn(
                            "w-full rounded-xl px-3 py-3 text-sm font-medium transition-all",

                            // estado padrão
                            !disabled && "bg-white/10 hover:bg-white/20 text-white",

                            // estado desabilitado geral
                            disabled && "cursor-not-allowed opacity-50",

                            // horário já reservado
                            taken && "line-through",

                            // horário passado
                            past && "line-through"
                        )}
                        title={
                            taken
                                ? "Horário já reservado"
                                : past
                                    ? "Horário no passado"
                                    : "Disponível"
                        }
                    >
                        {formatTime(slot)}
                    </button>
                );
            })}
        </div>
    );
}