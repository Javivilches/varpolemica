import { supabase } from '../config/supabase.js';
import { forceNumber } from '../utils/number.js';
import { getCurrentUser } from '../services/auth.service.js';
import { removeDuplicates } from '../utils/array.js';
import { handle as handleError } from "../utils/error.js";
import { getByUserID as getProfileByUserID } from "./profile.service.js";

export async function getByPlayIDS(playIDS) {
    // Verificar que exista cliente de supabase
    if( !supabase ){
        return {};
    }
    // QUitar duplicados
    const ids = removeDuplicates(playIDS);
    // Verificar que tenga elementos
    if( !ids.length ){
        return {};
    }
    // Consultar votos en base de datos
    try {
        const { data, error } = await supabase.from("votos").select("jugada_id,voto").in("jugada_id", ids);
        // Verificar que no haya algun error
        handleError(error)
        // Crear respuesta
        const formattedVotes = {};
        // Iterar id de jugadas
        ids.forEach((id) => {
            formattedVotes[id] = { 
                si: 0, 
                no: 0, 
                total: 0
            };
        });
        // Iterar datos
        (data || []).forEach((row) => {
            const id = row.jugada_id;
            // Si no esta dentro del objeto agregarlo
            if( !formattedVotes[id] ){
                formattedVotes[id] = { 
                    si: 0, 
                    no: 0, 
                    total: 0 
                };
            }
            // Obtener voto
            switch( normalize(row.voto) ){
                case "si": formattedVotes[id].si += 1; formattedVotes[id].total += 1; break;
                case "no": formattedVotes[id].no += 1; formattedVotes[id].total += 1; break;
            }
        });
        // Regresar votos
        return formattedVotes;
    } catch (e) {
        console.error("No se pudieron cargar los votos online", e);

        return {};
    }
}

export async function create(jugadaId, voto, userID) {
    // Verificar que este cargado el cliente de supabase
    if( !supabase ){
        throw new Error("Servicio no disponible");
    }
    // Verificar que el usuario tenga sesion activa
    if( !userID ){
        throw new Error("Debes iniciar sesión");
    }
    // Obtener el perfil del usuario actual
    const profile = await getProfileByUserID(userID);
    // Verificar que tenga un nombre usuario
    if( !profile?.username ){
        throw new Error("Debes crear un nombre de usuario antes de votar");
    }
    // Registrar el voto
    const { error } = await supabase.from("votos").insert({
        voto,
        user_id: userID,
        jugada_id: jugadaId,
    });
    // Emitir error si existe
    handleError(error)
}

export async function getByUserID(jugadaId, userID) {
    // Verificar que este cargado el cliente de supabase
    if( !supabase ){
        throw new Error("Servicio no disponible");
    }
    // Verificar que el usuario tenga sesion activa
    if( !userID ){
        throw new Error("Debes iniciar sesión");
    }
    // COnsultar
    try {
        const { data, error } = await supabase.from("votos")
            .select("voto")
            .eq("jugada_id", jugadaId)
            .eq("user_id", userID)
            .maybeSingle();
        // Manejar error
        handleError(error)

        return data?.voto || "";
    } catch (e) {
        console.error("No se pudo obtener el voto del usuario", e);
        return "";
    }
}

export function compare(votosSi, votosNo) {
    if (votosNo > votosSi) return "no";
    if (votosSi > votosNo) return "si";
    return "";
}

export function merge(plays, votes) {
    return plays.map((j) => {
        const online = votes[j.id] || { si: 0, no: 0 };
        // Obtener totales
        const votosSi = forceNumber(j.votosInicialesSi) + forceNumber(online.si);
        const votosNo = forceNumber(j.votosInicialesNo) + forceNumber(online.no);
        // Regresar mezcla
        return {
            ...j,
            votosSi,
            votosNo,
            encuesta: compare(votosSi, votosNo),
            totalVotos: votosSi + votosNo,
        };
    });
}
