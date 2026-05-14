import { getImpact } from './plays.js';
import { extractDigits } from '../utils/text.js';

export function getFolderVariants(rawRound) { 
    const round = extractDigits(rawRound);
    // Regresar posibles
    return [
        `Jornada-${round}`, 
        `Jornada ${round}`, 
        `jornada-${round}`, 
        `jornada ${round}`
    ]; 
}

export function buildData(plays) {
    const map = new Map();
    // Iterar jugada
    plays.forEach((j) => {
        // Obtener numero de jugada
        const key = Number(j.jornada || 0);
        // Si esta vacio finalizar
        if( !key ){
            return;
        }
        // Si no tiene llave inicializar
        if( !map.has(key) ){
            map.set(key, { 
                barca: 0, 
                madrid: 0,
                jornada: key,
            });
        }
        //
        const reg = map.get(key);
        const impact = getImpact(j.categoria, j.subtipo, j.encuesta);
        // SUmar
        if (j.equipo === "barcelona") reg.barca += impact;
        if (j.equipo === "madrid") reg.madrid += impact;
    });
    // Regresar data
    return Array.from(map.values()).sort((a, b) => a.jornada - b.jornada);
}