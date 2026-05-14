import { normalize } from '../utils/text.js';

export function format(category) {
    switch( normalize(category) ){
        case 'gol'    : return 'Gol'; 
        case 'roja'   : return 'Roja'; 
        case 'penalti': return 'Penalti'; 
        default       : return category || '';
    }
}
