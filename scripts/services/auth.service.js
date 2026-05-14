import { supabase } from '../config/supabase.js';
import { handle as handleError } from "../utils/error.js";

export async function loginConGoogle() {
    // Verificar que este cargado el cliente de supabase
    if( !supabase ){
        throw new Error("Servicio no disponible");
    }
    //
    const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { 
            redirectTo : window.location.href.split("#")[0]
        }
    });
    // Manejera error
    handleError(error);
}

export async function logout() {
    // Verificar que este seteado el supabase
    if( !supabase ){
        return null;
    }
    // Cerrar sesion en supabase
    const { error } = await supabase.auth.signOut();
    // Manejera error
    handleError(error);
}

export async function getCurrentUser() {
    // Verificar que este seteado el supabase
    if( !supabase ){
        return null;
    }
    // Obtener usuario en caso de no existir regresar null
    try {
        const { data, error } = await supabase.auth.getUser();
        // Verificar que no haya error
        handleError(error);
        //
        return data?.user || null;
    } catch (e) {
        console.error("No se pudo obtener el usuario actual", e);
        return null;
    }
}