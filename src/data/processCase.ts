// Caso de análisis funcional: cómo se gestionaban los turnos de una peluquería
// antes del sistema y cómo quedó el proceso con TuTurnoYa.
// El diagrama se dibuja a partir de estos datos: carril (lane) + columna de cada paso.

export type LaneId = "cliente" | "peluqueria" | "sistema";

export type FlowNodeType = "start" | "task" | "gateway" | "end";

export type FlowNode = {
    id: string;
    type: FlowNodeType;
    lane: LaneId;
    /** Columna del diagrama (0 = la primera) */
    col: number;
    label: string;
    /** Lo que se observó o se resolvió en este paso */
    detail: string;
    /** Paso que genera demoras, errores o dependencia de una persona */
    bottleneck?: boolean;
    /** Tarea que alguien de la peluquería hace a mano */
    manual?: boolean;
};

export type FlowEdge = { from: string; to: string; label?: string };

export type ProcessVersion = {
    title: string;
    summary: string;
    nodes: FlowNode[];
    edges: FlowEdge[];
};

export const LANES: { id: LaneId; label: string }[] = [
    { id: "cliente", label: "Cliente" },
    { id: "peluqueria", label: "Peluquería" },
    { id: "sistema", label: "Sistema" },
];

export const PROCESS_CASE = {
    project: "TuTurnoYa",
    context: "Peluquería con varias sucursales, barberos y servicios",
};

export const processVersions: Record<"antes" | "despues", ProcessVersion> = {
    antes: {
        title: "Proceso actual",
        summary:
            "Los turnos se piden por mensaje y se anotan a mano. Todo depende de que haya alguien disponible para responder y de que la agenda esté al día.",
        nodes: [
            {
                id: "a-inicio",
                type: "start",
                lane: "cliente",
                col: 0,
                label: "Necesita un turno",
                detail: "El proceso arranca cuando el cliente quiere atenderse. No hay un canal único: cada uno pide el turno como puede.",
            },
            {
                id: "a-pide",
                type: "task",
                lane: "cliente",
                col: 1,
                label: "Escribe por WhatsApp o llama",
                detail: "El pedido llega por WhatsApp, por teléfono o en persona. Fuera del horario del local, el mensaje queda esperando respuesta.",
            },
            {
                id: "a-agenda",
                type: "task",
                lane: "peluqueria",
                col: 2,
                label: "Revisa la agenda en papel",
                detail: "Cada sucursal y cada barbero tienen su propia agenda. Para responder hay que buscar el día, el barbero y ver qué queda libre.",
                bottleneck: true,
                manual: true,
            },
            {
                id: "a-hay",
                type: "gateway",
                lane: "peluqueria",
                col: 3,
                label: "¿Hay horario?",
                detail: "Si el horario pedido está ocupado, empieza una negociación por mensaje hasta encontrar uno que le sirva al cliente.",
            },
            {
                id: "a-propone",
                type: "task",
                lane: "cliente",
                col: 3,
                label: "Propone otro día u horario",
                detail: "La ida y vuelta de mensajes puede repetirse varias veces. Cada vuelta suma demora y es un momento en el que el cliente puede abandonar.",
                bottleneck: true,
            },
            {
                id: "a-anota",
                type: "task",
                lane: "peluqueria",
                col: 4,
                label: "Anota el turno a mano",
                detail: "Al transcribir a mano aparecen errores: turnos superpuestos, nombres mal anotados o turnos que nunca se anotaron.",
                bottleneck: true,
                manual: true,
            },
            {
                id: "a-confirma",
                type: "task",
                lane: "peluqueria",
                col: 5,
                label: "Confirma por mensaje",
                detail: "Alguien tiene que volver a escribirle al cliente para confirmar día, hora y barbero.",
                manual: true,
            },
            {
                id: "a-recuerda",
                type: "task",
                lane: "peluqueria",
                col: 6,
                label: "Recuerda el turno el día anterior",
                detail: "Recordar los turnos uno por uno lleva tiempo y es lo primero que se deja de hacer en los días de mucho trabajo. Sin recordatorio, aumentan las ausencias.",
                bottleneck: true,
                manual: true,
            },
            {
                id: "a-fin",
                type: "end",
                lane: "cliente",
                col: 7,
                label: "Asiste al turno",
                detail: "El cliente llega a atenderse, siempre que el turno haya quedado bien anotado y no se le haya olvidado.",
            },
        ],
        edges: [
            { from: "a-inicio", to: "a-pide" },
            { from: "a-pide", to: "a-agenda" },
            { from: "a-agenda", to: "a-hay" },
            { from: "a-hay", to: "a-propone", label: "No" },
            { from: "a-propone", to: "a-agenda" },
            { from: "a-hay", to: "a-anota", label: "Sí" },
            { from: "a-anota", to: "a-confirma" },
            { from: "a-confirma", to: "a-recuerda" },
            { from: "a-recuerda", to: "a-fin" },
        ],
    },
    despues: {
        title: "Proceso propuesto",
        summary:
            "El cliente reserva solo, viendo la disponibilidad real. El sistema valida y registra el turno, y cada barbero ve su agenda actualizada en su panel.",
        nodes: [
            {
                id: "d-inicio",
                type: "start",
                lane: "cliente",
                col: 0,
                label: "Necesita un turno",
                detail: "El cliente entra a reservar desde el celular, a cualquier hora y sin esperar a que alguien le responda.",
            },
            {
                id: "d-elige",
                type: "task",
                lane: "cliente",
                col: 1,
                label: "Elige sucursal, servicio y barbero",
                detail: "La reserva es guiada: primero la sucursal, después el servicio y el barbero. Se elimina el ida y vuelta de mensajes para definir qué necesita.",
            },
            {
                id: "d-horarios",
                type: "task",
                lane: "sistema",
                col: 2,
                label: "Muestra los horarios libres",
                detail: "La disponibilidad se calcula en tiempo real según la agenda de cada barbero y la duración del servicio. Solo se ofrecen horarios que realmente están libres.",
            },
            {
                id: "d-confirma",
                type: "task",
                lane: "cliente",
                col: 3,
                label: "Elige horario y confirma",
                detail: "Como solo ve horarios disponibles, el cliente confirma en un paso. Ya no hace falta negociar otro día por mensaje.",
            },
            {
                id: "d-registra",
                type: "task",
                lane: "sistema",
                col: 4,
                label: "Registra y bloquea el horario",
                detail: "El turno queda guardado y el horario se bloquea, así dos clientes no pueden reservar el mismo. Desaparecen los errores de transcripción.",
            },
            {
                id: "d-panel",
                type: "task",
                lane: "peluqueria",
                col: 5,
                label: "El barbero lo ve en su panel",
                detail: "Cada barbero tiene su panel con sus turnos, y el dashboard general muestra la agenda de todas las sucursales. Nadie tiene que pasar turnos de una agenda a otra.",
            },
            {
                id: "d-fin",
                type: "end",
                lane: "cliente",
                col: 6,
                label: "Asiste al turno",
                detail: "El cliente llega a su turno y la peluquería dedica su tiempo a atender, no a administrar la agenda.",
            },
        ],
        edges: [
            { from: "d-inicio", to: "d-elige" },
            { from: "d-elige", to: "d-horarios" },
            { from: "d-horarios", to: "d-confirma" },
            { from: "d-confirma", to: "d-registra" },
            { from: "d-registra", to: "d-panel" },
            { from: "d-panel", to: "d-fin" },
        ],
    },
};

/** Indicadores que se calculan a partir del propio diagrama (no son números inventados) */
export function processMetrics(version: ProcessVersion) {
    const tasks = version.nodes.filter((n) => n.type === "task");
    return {
        steps: tasks.length,
        manual: tasks.filter((n) => n.manual).length,
        bottlenecks: version.nodes.filter((n) => n.bottleneck).length,
    };
}
