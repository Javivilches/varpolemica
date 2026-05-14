import { normalize } from '../utils/text.js';

export function parseLine(line, delimiter) {
    // Quitar tabulaciones
    if( delimiter === "\t" ){
        return line.split("\t").map((c) => c.trim());
    }

    const result = [];
    let current = "";
    let inQuotes = false;

    for(let i = 0; i < line.length; i++) {
        const ch = line[i];
        const next = line[i + 1];
        // Verificar que sea vacio
        if( ch === '"' ){
            if( inQuotes && next === '"' ){
                current += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (ch === delimiter && !inQuotes) {
            result.push(current);
            current = "";
        } else {
            current += ch;
        }
    }

    result.push(current);
    return result.map((c) => c.trim());
}

export function parse(text) {
    const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
    // Verifciar que tenga datos
    if( lines.length < 2 ){
        return [];
    }

    const delimiter = getDelimiter(text);
    const headers = parseLine(lines[0], delimiter).map(normalize);

    return lines.slice(1).map((line) => {
        const values = parseLine(line, delimiter);
        const row = {};
        headers.forEach((h, idx) => {
            row[h] = values[idx] ?? "";
        });
        return row;
    })
    .filter((row) => Object.values(row).some((v) => String(v).trim() !== ""));
}

export function getDelimiter(text) {
    const first = text.split(/\r?\n/).find((l) => l.trim() !== "") || "";
    const tabs = (first.match(/\t/g) || []).length;
    const commas = (first.match(/,/g) || []).length;
    const semis = (first.match(/;/g) || []).length;

    if (tabs >= commas && tabs >= semis && tabs > 0) return "\t";
    if (semis > commas) return ";";
    return ",";
}