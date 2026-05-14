import { normalize } from '../utils/text.js';
import { getImpact } from '../domain/plays.js';
import { forceNumber } from '../utils/number.js';

export function formatTeamName(teamName) {
    const normalizedTeamName = normalize(teamName);
    // Verificar 
    switch(true){
        case (normalizedTeamName.includes("barcelona") || normalizedTeamName === "barca" || normalizedTeamName === "barça"): return "barcelona";
        case (normalizedTeamName.includes("real madrid") || normalizedTeamName === "madrid"): return "madrid";
        default: return "";
    }
}

export function createEmptyBlock() {
    return { 
        si: 0, 
        no: 0, 
        total: 0, 
        balance: 0 
    };
}

export function createEmpty() {
    return {
        barcelona: {
            penalti: {
                pitado_favor: createEmptyBlock(),
                pitado_contra: createEmptyBlock(),
                no_pitado_favor: createEmptyBlock(),
                no_pitado_contra: createEmptyBlock()
            },
            gol: {
                anulado_favor: createEmptyBlock(),
                anulado_contra: createEmptyBlock(),
                concedido_favor: createEmptyBlock(),
                concedido_contra: createEmptyBlock(),
            },
            roja: {
                sacada_rival: createEmptyBlock(),
                sacada_equipo: createEmptyBlock(),
                no_sacada_rival: createEmptyBlock(),
                no_sacada_equipo: createEmptyBlock(),
            }
        },
        madrid: {
            penalti: {
                pitado_favor: createEmptyBlock(),
                pitado_contra: createEmptyBlock(),
                no_pitado_favor: createEmptyBlock(),
                no_pitado_contra: createEmptyBlock()
            },
            gol: {
                anulado_favor: createEmptyBlock(),
                anulado_contra: createEmptyBlock(),
                concedido_favor: createEmptyBlock(),
                concedido_contra: createEmptyBlock(),
            },
            roja: {
                sacada_rival: createEmptyBlock(),
                sacada_equipo: createEmptyBlock(),
                no_sacada_rival: createEmptyBlock(),
                no_sacada_equipo: createEmptyBlock(),
            }
        }
    };
}

export function build(plays) {
    const resumen = createEmpty();
    const jugadasVAR = [];
    // Iterar jugadas
    for(const j of plays) {
        const equipo = normalize(j.equipoResumen);
        const subtipo = normalize(j.subtipo);
        const categoria = normalize(j.categoria);
        // Verificar que no haya ninguno vacio
        if( !equipo || !categoria || !subtipo ){
            continue;
        }
        // 
        jugadasVAR.push({
            id: j.id,
            jornada: j.jornada,
            equipoVisible: j.equipoAfectado,
            competicion: j.competicion,
            tipoFiltro: categoria,
            equipo,
            categoria,
            subtipo,
            encuesta: j.encuesta,
            arbitro: j.arbitro || "",
            var: j.var || "",
            partido: j.partido || "",
            minuto: j.minuto || "",
            decision: j.decision || "",
            pregunta: j.pregunta || "",
            votosSi: forceNumber(j.votosSi),
            votosNo: forceNumber(j.votosNo),
            totalVotos: forceNumber(j.totalVotos)
        });
        // Definir bloque
        const block = resumen[equipo]?.[categoria]?.[subtipo];
        // Si no existe continuar a la siguiente ronda
        if( !block ){
            continue;
        }
        // Aumentar el total del bloque
        block.total += 1;
        // Verificar el tipo de encuesta
        switch( j.encuesta ){
            case "si": block.si += 1; break;
            case "no": block.no += 1; break;
        }
        // 
        block.balance += getImpact(categoria, subtipo, j.encuesta);
    }

    return { resumen, jugadasVAR };
}


export function buildBlocks(resumen) {
    return ["penalti", "gol", "roja"].map((cat) => ({
        key: cat,
        barca: Object.values(resumen.barcelona[cat]).reduce((a, b) => a + forceNumber(b.balance), 0),
        madrid: Object.values(resumen.madrid[cat]).reduce((a, b) => a + forceNumber(b.balance), 0)
    }));
}