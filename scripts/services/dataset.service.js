import { parse } from '../utils/csv.js';
import { supabase } from '../config/supabase.js';
import { forceNumber } from '../utils/number.js';
import { valueFromRow } from '../utils/object.js';
import { extractDigits } from '../utils/text.js';

import * as roundDomain from '../domain/rounds.js'
import * as summaryDomain from '../domain/summary.js';
import * as voteService from '../services/votes.service.js';

export async function loadDataset() {
    const plays = await loadCSVJugadas();
    const mergedPlays = voteService.merge(plays, await voteService.getByPlayIDS(plays.map((j) => j.id)));
    //
    const { resumen, jugadasVAR } = summaryDomain.build(mergedPlays)
    //
    return {
        resumen,
        jugadasVAR,
        //
        jugadas: mergedPlays,
        jornadasData: roundDomain.buildData(jugadasVAR),
        resumenBloques: summaryDomain.buildBlocks(resumen),
    };
}

// async function loadJugadasPublicas() {
//     // Cargar jugadas desde el archivo
//     const plays = await loadCSVJugadas();
//     // Formatear respuesta
//     return plays.map((j) => {
//         const votosSi = forceNumber(j.votosInicialesSi);
//         const votosNo = forceNumber(j.votosInicialesNo);
//         // 
//         return {
//             ...j,
//             votosSi,
//             votosNo,
//             totalVotos: votosSi + votosNo,
//             encuesta: encuestaGanadora(votosSi, votosNo)
//         };
//     });
// }

export async function loadCSVJugadas() {
    // Consultar documento de jugadas
    const resp = await fetch("/assets/docs/jugadas.csv", { cache: "no-store" });
    // Verificar si se pudo descargar
    if( !resp.ok ){
        throw new Error("No se pudo cargar jugadas.csv");
    }
    // Obtener el documento como texto
    const text = await resp.text();
    const rows = parse(text);
    // Iterar filas
    return rows.map((row, index) => {
            const jornadaRaw = valueFromRow(row, ["Jornada", "jornada"]);
            //
            return {
                id: valueFromRow(row, ["id"]) || String(index + 1),
                competicion: valueFromRow(row, ["Competición", "Competicion", "competicion"]) || "LaLiga",
                jornada: extractDigits(jornadaRaw),
                partido: valueFromRow(row, ["Partido", "partido"]),
                arbitro: valueFromRow(row, ["Árbitro", "Arbitro", "arbitro"]),
                var: valueFromRow(row, ["VAR", "var", "Arbitro VAR", "Árbitro VAR", "arbitro_var"]),
                minuto: valueFromRow(row, ["Minuto", "minuto"]),
                equipoAfectado: valueFromRow(row, ["Equipo afectado", "equipo afectado", "equipo_afectado"]),
                categoria: valueFromRow(row, ["Categoría", "Categoria", "categoria"]),
                subtipo: valueFromRow(row, ["Subtipo", "subtipo"]),
                pregunta: valueFromRow(row, ["Pregunta", "pregunta"]),
                decision: valueFromRow(row, [
                    "Decisión arbitral",
                    "Decision arbitral",
                    "decision arbitral",
                    "decision_arbitral"
                ]),
                descripcion: valueFromRow(row, ["Descripción", "Descripcion", "descripcion"]),
                slugImagen: valueFromRow(row, ["slug_imagen", "slug imagen"]),
                slugImagen2: valueFromRow(row, ["slug_imagen2", "slug imagen2"]),
                slugImagen3: valueFromRow(row, ["slug_imagen3", "slug imagen3"]),
                slugImagen4: valueFromRow(row, ["slug_imagen4", "slug imagen4"]),
                slugImagen5: valueFromRow(row, ["slug_imagen5", "slug imagen5"]),
                slugVideo: valueFromRow(row, ["slug_video", "slug video"]),
                slugVideo2: valueFromRow(row, ["slug_video2", "slug video2"]),

                respuestaSi: valueFromRow(row, ["Respuesta si", "respuesta si", "respuesta_si"]) || "Sí",
                respuestaNo: valueFromRow(row, ["Respuesta no", "respuesta no", "respuesta_no"]) || "No",

                votosInicialesSi: forceNumber(valueFromRow(row, ["votos iniciales si", "Votos iniciales si", "votos_iniciales_si"])),
                votosInicialesNo: forceNumber(valueFromRow(row, ["votos iniciales no", "Votos iniciales no", "votos_iniciales_no"])),

                comentario1: valueFromRow(row, ["comentario1"]),
                usuariocomentario1: valueFromRow(row, ["usuariocomentario1", "usuario comentario1", "usuario_comentario1"]),
                fechacomentario1: valueFromRow(row, ["fechacomentario1", "fecha comentario1", "fecha_comentario1"]),

                comentario2: valueFromRow(row, ["comentario2"]),
                usuariocomentario2: valueFromRow(row, ["usuariocomentario2", "usuario comentario2", "usuario_comentario2"]),
                fechacomentario2: valueFromRow(row, ["fechacomentario2", "fecha comentario2", "fecha_comentario2"]),

                comentario3: valueFromRow(row, ["comentario3"]),
                usuariocomentario3: valueFromRow(row, ["usuariocomentario3", "usuario comentario3", "usuario_comentario3"]),
                fechacomentario3: valueFromRow(row, ["fechacomentario3", "fecha comentario3", "fecha_comentario3"]),

                comentario4: valueFromRow(row, ["comentario4"]),
                usuariocomentario4: valueFromRow(row, ["usuariocomentario4", "usuario comentario4", "usuario_comentario4"]),
                fechacomentario4: valueFromRow(row, ["fechacomentario4", "fecha comentario4", "fecha_comentario4"]),

                comentario5: valueFromRow(row, ["comentario5"]),
                usuariocomentario5: valueFromRow(row, ["usuariocomentario5", "usuario comentario5", "usuario_comentario5"]),
                fechacomentario5: valueFromRow(row, ["fechacomentario5", "fecha comentario5", "fecha_comentario5"])
            };
        })
        .filter((j) => j.jornada && j.partido && j.categoria)
        .map((j) => ({ ...j, equipoResumen: summaryDomain.formatTeamName(j.equipoAfectado) }));
}