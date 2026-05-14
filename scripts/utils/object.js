import { normalize } from '../utils/text.js';

export function valueFromRow(row, keys) {
    for (const key of keys) {
        const n = normalize(key);
        if (row[n] !== undefined && row[n] !== "") return row[n];
    }
    return "";
}