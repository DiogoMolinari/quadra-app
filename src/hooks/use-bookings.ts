// Hooks responsáveis pelo gerenciamento dos agendamentos.
// Realizam consultas, criação e cancelamento de reservas,
// integrando o React Query com o banco de dados Supabase.

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "../integrations/supabase/client";
export interface Booking {
    id: string;
    start_time: string; // ISO
    responsible_name: string;
    players: string;
    created_at: string;
}
const QUERY_KEY = ["bookings"] as const;
export function useBookings() {
    return useQuery({
        queryKey: QUERY_KEY,
        queryFn: async (): Promise<Booking[]> => {
            // Traz apenas agendamentos futuros
            const cutoff = new Date();
            cutoff.setMinutes(0, 0, 0);
            const { data, error } = await supabase
                .from("bookings")
                .select("*")
                .gte("start_time", cutoff.toLocaleString("sv-SE"))
                .order("start_time", { ascending: true });
            if (error) throw error;
            return (data ?? []) as Booking[];
        },
        refetchInterval: 30_000,
    });
}
export function useCreateBooking() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (input: {
            start_time: Date;
            responsible_name: string;
            players: string;
        }) => {
            const { data, error } = await supabase
                .from("bookings")
                .insert({
                    start_time: input.start_time.toLocaleString("sv-SE"),
                    responsible_name: input.responsible_name.trim(),
                    players: input.players.trim(),
                })
                .select()
                .single();
            if (error) {
                // Conflito de horário (unique) 
                if (error.code === "23505") {
                    throw new Error("Este horário já foi reservado. Escolha outro.");
                }
                throw new Error(error.message);
            }
            return data as Booking;
        },
        onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEY }),
    });
}
export function useCancelBooking() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: async (id: string) => {
            const { error } = await supabase.from("bookings").delete().eq("id", id);
            if (error) throw new Error(error.message);
        },
        onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEY }),
    });
}
