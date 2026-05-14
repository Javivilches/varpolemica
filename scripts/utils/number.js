export function forceNumber(text){
    const number = Number(text);
    // Verificar si es numero
    return Number.isFinite(number) ? number : 0;
}