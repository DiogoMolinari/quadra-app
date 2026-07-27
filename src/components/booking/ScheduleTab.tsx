// Tela principal de agendamento: seleção de dia, horário e confirmação.


import { useState } from "react";
import { DaySelector } from "./DaySelector";
import { TimeSlots } from "./TimeSlots";
import { BookingDialog } from "./BookingDialog";
import { useBookings } from "../../hooks/use-bookings";
import { getAllowedDates } from "../../lib/booking-utils";
import { Card, CardContent } from "../ui/card";
import { Info } from "lucide-react";

export function ScheduleTab() {

    // Data selecionada (começa no primeiro dia permitido)
    const [date, setDate] = useState<Date>(() => getAllowedDates()[0]);

    // Horário escolhido (abre o modal quando definido)
    const [slot, setSlot] = useState<Date | null>(null);

    const { data: bookings = [], isLoading } = useBookings();

    return (
        <div className="space-y-6 mt-4">
            <Card className="border border-white/10 bg-white/5">
                <CardContent className="flex gap-3 p-3 text-xs leading-relaxed">
                    <Info className="h-4 w-4 shrink-0 text-primary mt-0.5" />

                    <p className="text-gray-400">
                        Você pode agendar a quadra com até{" "}
                        <strong className="text-white">2 dias de antecedência</strong>.
                        Horários ocupados aparecem riscados.
                    </p>
                </CardContent>
            </Card>

            <div className="space-y-1">
                <h2 className="text-sm font-semibold text-center mt-1">
                    Escolha o dia
                </h2>

                <DaySelector
                    selected={date}
                    onSelect={setDate}
                />
            </div>

            <div className="space-y-1">
                <h2 className="text-sm font-semibold text-center mt-3">
                    Escolha o horário
                </h2>

                {isLoading ? (
                    <p className="text-center text-xs text-gray-400 mt-2">
                        Carregando horários...
                    </p>
                ) : (
                    <TimeSlots
                        date={date}
                        bookings={bookings}
                        onPick={setSlot}
                    />
                )}
            </div>

            <BookingDialog
                slot={slot}
                onClose={() => setSlot(null)}
            />
        </div>
    );
}