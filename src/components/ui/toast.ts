// Notificaciones simples sin estado global: cualquier componente dispara un evento
// y <Toaster /> lo muestra. Evita pasar callbacks por varias capas.
export const TOAST_EVENT = "app:toast";

export function showToast(message: string) {
    window.dispatchEvent(new CustomEvent<string>(TOAST_EVENT, { detail: message }));
}

export async function copyToClipboard(text: string, successMessage = "Copiado al portapapeles") {
    try {
        if (!navigator.clipboard) throw new Error("Portapapeles no disponible");
        await navigator.clipboard.writeText(text);
        showToast(successMessage);
        return true;
    } catch {
        showToast("No se pudo copiar. Probá de nuevo.");
        return false;
    }
}
