import type { ComponentType } from "react";
import { CalendarIcon, CartIcon, DashboardIcon, WebIcon } from "../../components/icons.tsx";

export type Service = {
    title: string;
    description: string;
    icon: ComponentType<{ className?: string }>;
    features: string[];
};

export const services: Service[] = [
    {
        title: "Sitios web y landing pages",
        description:
            "Sitios rápidos, responsivos y accesibles que presentan tu negocio y convierten visitas en consultas.",
        icon: WebIcon,
        features: ["Diseño adaptado a cualquier pantalla", "SEO técnico y buen rendimiento", "Formularios y contacto por WhatsApp"],
    },
    {
        title: "Sistemas de reservas y turnos",
        description:
            "Agenda online para que tus clientes reserven solos, con horarios disponibles en tiempo real y sin llamadas de por medio.",
        icon: CalendarIcon,
        features: ["Disponibilidad en tiempo real", "Confirmaciones por email", "Agenda diaria para el negocio"],
    },
    {
        title: "Paneles de gestión a medida",
        description:
            "Dashboards para administrar productos, clientes o turnos desde un solo lugar, con acceso seguro por roles.",
        icon: DashboardIcon,
        features: ["Autenticación y roles con JWT", "Bases de datos con PostgreSQL", "APIs REST con Node.js"],
    },
    {
        title: "Tiendas online",
        description:
            "Catálogos con filtros y gestión de productos, pensados para que vender online sea simple para vos y para tus clientes.",
        icon: CartIcon,
        features: ["Catálogo con búsqueda y filtros", "Panel de productos y stock", "Pedidos que se cierran por WhatsApp"],
    },
];

export type ProcessStep = {
    title: string;
    description: string;
};

export const processSteps: ProcessStep[] = [
    {
        title: "Relevamiento",
        description: "Entiendo tu negocio y qué problema hay que resolver antes de escribir una sola línea de código.",
    },
    {
        title: "Diseño",
        description: "Defino la estructura, el modelo de datos y la interfaz, y lo validamos juntos.",
    },
    {
        title: "Desarrollo",
        description: "Construyo por etapas, con avances publicados online para que puedas probarlos desde el principio.",
    },
    {
        title: "Lanzamiento y soporte",
        description: "Publico el proyecto, lo dejo listo para crecer y te acompaño con ajustes y mejoras.",
    },
];
