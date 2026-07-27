// Exibe os agendamentos futuros agrupados por dia,
// com opção de cancelar um horário.


import { useState } from "react";
import { useBookings, useCancelBooking, type Booking } from "../../hooks/use-bookings";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle
} from "../ui/alert-dialog";
import { formatDateLong, formatTime } from "../../lib/booking-utils";
import { Calendar, Users, Trash2 } from "lucide-react";
import { toast } from "sonner";

export function BookingList() {
    const { data: bookings, isLoading } = useBookings();
    const cancel = useCancelBooking();
    const [toCancel, setToCancel] = useState<Booking | null>(null);

    function toLocalDate(date: Date | string) {
        const d = new Date(date);
        return new Date(
            d.getFullYear(),
            d.getMonth(),
            d.getDate(),
            d.getHours(),
            d.getMinutes(),
            d.getSeconds()
        );
    }

    if (isLoading) {
        return (
            <p className="py-8 text-center text-muted-foreground">
                Carregando agendamentos...
            </p>
        );
    }

    if (!bookings || bookings.length === 0) {
        return (
            <Card className="bg-white/5 border border-white/10">
                <CardContent className="py-12 text-center text-gray-400">
                    <Calendar className="mx-auto mb-3 h-10 w-10 opacity-50" />
                    <p>Nenhum agendamento futuro.</p>
                    <p className="text-sm">
                        Vá para "Agendar Quadra" para reservar um horário.
                    </p>
                </CardContent>
            </Card>
        );
    }

    const byDay = new Map<string, Booking[]>();
    for (const b of bookings) {
        const local = toLocalDate(b.start_time);
        const day = local.toDateString();

        const arr = byDay.get(day) ?? [];
        arr.push(b);
        byDay.set(day, arr);
    }

    async function handleCancel() {
        if (!toCancel) return;

        try {
            await cancel.mutateAsync(toCancel.id);
            toast.success("Agendamento cancelado.");
            setToCancel(null);
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Erro ao cancelar.");
        }
    }

    return (
        <>
            <div className="space-y-6">
                {[...byDay.entries()].map(([day, items]) => (
                    <div key={day}>
                        <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-400">
                            {formatDateLong(new Date(day))}
                        </h3>

                        <div className="space-y-2">
                            {items.map((b) => {
                                const local = toLocalDate(b.start_time);

                                return (
                                    <Card
                                        key={b.id}
                                        className="bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
                                    >
                                        <CardContent className="flex items-start justify-between gap-3 p-3">
                                            <div className="min-w-0 flex-1 space-y-1.5">

                                                <div className="flex items-center gap-2">
                                                    <Badge className="bg-white/10 text-white font-mono border-none">
                                                        {formatTime(local)}
                                                    </Badge>

                                                    <span className="truncate font-semibold text-white">
                                                        {b.responsible_name}
                                                    </span>
                                                </div>

                                                <p className="flex items-start gap-1 text-sm text-gray-400">
                                                    <Users className="mt-0.5 h-4 w-4 shrink-0" />
                                                    <span className="break-words">
                                                        {b.players}
                                                    </span>
                                                </p>
                                            </div>

                                            <Button
                                                size="icon"
                                                variant="ghost"
                                                onClick={() => setToCancel(b)}
                                                aria-label="Cancelar agendamento"
                                                className="opacity-60 hover:opacity-100 hover:bg-red-500/10"
                                            >
                                                <Trash2 className="h-4 w-4 text-red-400" />
                                            </Button>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            <AlertDialog
                open={!!toCancel}
                onOpenChange={(open) => !open && setToCancel(null)}
            >
                <AlertDialogContent className="bg-zinc-900 border border-white/10 text-white">
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            Cancelar agendamento?
                        </AlertDialogTitle>

                        <AlertDialogDescription className="text-gray-400">
                            {toCancel && (() => {
                                const local = toLocalDate(toCancel.start_time);

                                return (
                                    <>
                                        {formatDateLong(local)} às{" "}
                                        <strong className="text-white">
                                            {formatTime(local)}
                                        </strong>{" "}
                                        — {toCancel.responsible_name}
                                    </>
                                );
                            })()}
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel className="text-gray-400 hover:text-gray-200">
                            Voltar
                        </AlertDialogCancel>

                        <AlertDialogAction
                            onClick={handleCancel}
                            disabled={cancel.isPending}
                            className="bg-red-500 text-white hover:bg-red-600"
                        >
                            {cancel.isPending ? "Cancelando..." : "Sim, cancelar"}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}