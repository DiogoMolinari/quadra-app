// Componente de seleção de dias disponíveis para agendamento.

import { getAllowedDates } from "../../lib/booking-utils";
import { cn } from "../../lib/utils";

interface Props {
    selected: Date;
    onSelect: (date: Date) => void;
}

export function DaySelector({ selected, onSelect }: Props) {
    const dates = getAllowedDates();

    return (
        <div className="grid grid-cols-3 gap-2 mt-2">
            {dates.map((d) => {
                const active = d.toDateString() === selected.toDateString();

                return (
                    <button
                        key={d.toISOString()}
                        onClick={() => onSelect(d)}
                        className={cn(
                            "w-full rounded-lg px-2 py-2 text-center transition-all",

                            active
                                ? "bg-white text-black shadow-sm"
                                : "bg-white/10 text-white hover:bg-white/20"
                        )}
                    >
                        <div className="text-[10px] opacity-60">
                            {d.toLocaleDateString("pt-BR", { weekday: "short" })}
                        </div>

                        <div className="mt-0.5 text-sm font-semibold">
                            {d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}
                        </div>
                    </button>
                );
            })}
        </div>
    );
}