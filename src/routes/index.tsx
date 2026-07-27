// Página inicial da aplicação.
// Apresenta a interface principal de agendamento,
// com abas para reservar a quadra e visualizar reservas.

import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ScheduleTab } from "../components/booking/ScheduleTab";
import { BookingList } from "../components/booking/BookingList";

export default function HomePage() {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="border-b bg-card w-full">
                <div className="mx-auto max-w-2xl px-4 py-8 text-center">
                    <h1 className="text-3xl font-bold tracking-tight mb-2">
                        Quadra de Tênis - Condomínio
                    </h1>
                    <p className="text-gray-400 text-sm">
                        Reserve seu horário sem conflitos.
                    </p>
                </div>
            </header>

            <main className="w-full max-w-2xl mx-auto px-4 py-10 space-y-6">
                <Tabs defaultValue="schedule">
                    <TabsList className="flex justify-center gap-12 border-b border-slate-700 mb-6">

                        <TabsTrigger
                            value="schedule"
                            className="
        relative pb-4 text-base font-semibold text-slate-400 transition-all duration-300
        hover:text-white
        data-[state=active]:text-white

        after:content-['']
        after:absolute
        after:left-0
        after:-bottom-[1px]
        after:h-[2px]
        after:w-0
        after:bg-white
        after:transition-all
        after:duration-300

        data-[state=active]:after:w-full
      "
                        >
                            Agendar Quadra
                        </TabsTrigger>

                        <TabsTrigger
                            value="list"
                            className="
        relative pb-4 text-base font-semibold text-slate-400 transition-all duration-300
        hover:text-white
        data-[state=active]:text-white

        after:content-['']
        after:absolute
        after:left-0
        after:-bottom-[1px]
        after:h-[2px]
        after:w-0
        after:bg-white
        after:transition-all
        after:duration-300

        data-[state=active]:after:w-full
      "
                        >
                            Ver Agendamentos
                        </TabsTrigger>

                    </TabsList>

                    <TabsContent value="schedule">
                        <ScheduleTab />
                    </TabsContent>

                    <TabsContent value="list">
                        <BookingList />
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
}