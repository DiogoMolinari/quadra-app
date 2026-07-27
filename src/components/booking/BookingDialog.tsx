// Modal de confirmação de agendamento: mostra o horário selecionado,
// coleta dados do usuário e envia o booking para o backend.

import React, { useState, useEffect } from "react";
import { useCreateBooking } from "../../hooks/use-bookings";
import { toast } from "sonner";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from "../ui/dialog";

import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";

interface Props {
    slot: Date | null;
    onClose: () => void;
}

export function BookingDialog({ slot, onClose }: Props) {
    const [responsible, setResponsible] = useState("");
    const [players, setPlayers] = useState("");

    const createBooking = useCreateBooking();

    useEffect(() => {
        if (slot) {
            setResponsible("");
            setPlayers("");
        }
    }, [slot]);

    if (!slot) return null;

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        await createBooking.mutateAsync({
            start_time: slot as Date,
            responsible_name: responsible,
            players,
        });

        toast.success("Horário reservado com sucesso!");
        onClose();
    }

    return (
        <Dialog
            open={!!slot}
            onOpenChange={(open) => !open && onClose()}
        >
            <DialogContent className="bg-zinc-900 border border-white/10 text-white max-w-md rounded-xl">

                <DialogHeader className="space-y-1">
                    <DialogTitle className="text-lg font-semibold text-center">
                        Confirmar agendamento
                    </DialogTitle>

                    <DialogDescription className="text-center text-sm text-gray-400">
                        {slot.toLocaleString("pt-BR")}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 mt-4">

                    <div className="space-y-1">
                        <Label htmlFor="responsible" className="text-xs text-gray-400">
                            Morador Responsável
                        </Label>

                        <Input
                            id="responsible"
                            value={responsible}
                            onChange={(e) => setResponsible(e.target.value)}
                            placeholder="Nome"
                            className="bg-white/5 border-white/10 focus:border-white/30 focus:ring-0"
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="players" className="text-xs text-gray-400">
                            Jogadores
                        </Label>

                        <Textarea
                            id="players"
                            value={players}
                            onChange={(e) => setPlayers(e.target.value)}
                            placeholder="Jogador1 x Jogador2"
                            className="bg-white/5 border-white/10 focus:border-white/30 focus:ring-0 min-h-[80px]"
                        />
                    </div>

                    <DialogFooter className="flex justify-between gap-2 pt-2">

                        <Button
                            type="button"
                            variant="ghost"
                            onClick={onClose}
                            className="text-gray-400 hover:text-black"
                        >
                            Cancelar
                        </Button>

                        <Button
                            type="submit"
                            disabled={createBooking.isPending}
                            className="bg-emerald-500 text-white font-semibold hover:bg-emerald-600"
                        >
                            {createBooking.isPending
                                ? "Reservando..."
                                : "Confirmar"}
                        </Button>

                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}