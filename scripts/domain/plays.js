import { normalize } from "../utils/text.js";

// obtenerImpacto
export function getImpact(category, subtype, rawPoll) {
    const poll = normalize(rawPoll);
    // Verificar 
    if(poll !== "no"){
        return 0;
    }
    //
    switch(category){
        case "gol":
            switch(subtype){
                case "concedido_favor": return 1;
                case "concedido_contra": return -1;
                case "anulado_favor": return -1;
                case "anulado_contra": return 1;
                default: return 0;
            }
        break;

        case "roja":
            switch(subtype){
                case "sacada_equipo": return 0;
                case "no_sacada_equipo": return 1;
                case "sacada_rival": return 1;
                case "no_sacada_rival": return -1;
                default: return 0;
            }
        break;

        case "penalti":
            switch(subtype){
                case "pitado_favor": return 1;
                case "pitado_contra": return -1;
                case "no_pitado_favor": return -1;
                case "no_pitado_contra": return 1;
                default: return 0;
            }
        break;       
        default: return 0; 
    }
}