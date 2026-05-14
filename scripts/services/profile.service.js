import { supabase } from '../config/supabase.js';
import { clean as cleanText } from "../utils/text.js";
import { handle as handleError } from "../utils/error.js";

export async function getByUserID(userID) {
    // Verificar que este seteado el supabase
    if (!supabase) {
        throw new Error("Servicio no disponible");
    }
    // Consultar data
    try {
        const { data, error } = await supabase
            .from("profiles")
            .select("id,username")
            .eq("id", userID)
            .maybeSingle();
        // Verificar si existe error
        handleError(error)
        // Regresar data
        return data || null;
    } catch (e) {
        console.error("No se pudo obtener el perfil actual", e);
        return null;
    }
}

export async function create(username, userID) {
    // Verificar que este seteado el supabase
    if (!supabase) {
        throw new Error("Servicio no disponible");
    }
    // Limpiar data
    username = cleanText(username);
    // Verificar que no este vacio
    if( !username ){
        throw new Error("Nombre de usuario vacío");
    }
    // Crear registro
    const { error } = await supabase.from("profiles").insert({ id: userID, username: username });
    // Manejar error
    handleError(error)
}