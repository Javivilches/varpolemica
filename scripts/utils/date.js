export function formatDate(dateValue) {
    try {
        if( !dateValue ){
            return "";
        }
        // 
        const raw = String(dateValue).trim();
        const isoDate = new Date(raw);
        // Si tiene fecha
        if( !isNaN(isoDate.getTime()) ){
            return isoDate.toLocaleString("es-ES", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            });
        }
        
        const dateMatch = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2}))?(?::(\d{2}))?$/);
        // Verificar que cumpla con la regla
        if( dateMatch ){
            const fecha = new Date(
                Number(dateMatch[3]),
                Number(dateMatch[2]) - 1,
                Number(dateMatch[1]),
                Number(dateMatch[4] || 0),
                Number(dateMatch[5] || 0),
                Number(dateMatch[6] || 0)
            );
            // Verificar que sea una fecha valida
            if( !isNaN(fecha.getTime()) ){
                return fecha.toLocaleString("es-ES", {
                    day: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    month: "2-digit",
                    minute: "2-digit"
                });
            }
        }
        // Regresar el valor sin modificaciones
        return raw;
    } catch {
        return "";
    }
}