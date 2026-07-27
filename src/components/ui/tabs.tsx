// Componentes de abas reutilizáveis.
// Permitem criar navegação por diferentes conteúdos,
// controlando qual aba está ativa através de um contexto.


import React, { createContext, useContext, useState } from "react";

type TabsContextType = {
    value: string;
    setValue: (value: string) => void;
};

const TabsContext = createContext<TabsContextType | null>(null);

export function Tabs({
    defaultValue,
    children,
}: {
    defaultValue: string;
    children: React.ReactNode;
}) {
    const [value, setValue] = useState(defaultValue);

    return (
        <TabsContext.Provider value={{ value, setValue }}>
            <div>{children}</div>
        </TabsContext.Provider>
    );
}

export function TabsList({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={`flex gap-2 border-b ${className || ""}`}>
            {children}
        </div>
    );
}

export function TabsTrigger({
    value,
    children,
    className,
}: {
    value: string;
    children: React.ReactNode;
    className?: string;
}) {
    const context = useContext(TabsContext);
    if (!context) return null;

    const isActive = context.value === value;

    return (
        <button
            onClick={() => context.setValue(value)}
            className={`px-4 py-2 text-sm font-medium border-b-2 ${isActive
                ? "border-white text-white"
                : "border-transparent text-gray-500"
                } ${className || ""}`}
        >
            {children}
        </button>
    );
}

export function TabsContent({
    value,
    children,
    className,
}: {
    value: string;
    children: React.ReactNode;
    className?: string;
}) {
    const context = useContext(TabsContext);
    if (!context || context.value !== value) return null;

    return <div className={`mt-4 ${className || ""}`}>{children}</div>;
}