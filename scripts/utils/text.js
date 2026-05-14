export function normalize(txt) {
    return (txt || "")
        .toString()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

export function escapeHtml(text) {
    return (text || "")
        .toString()
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

export function extractDigits(v){
    const digits = String(v || "").match(/\d+/);
    return digits ? digits[0] : "";
}

export function clean(text){
    return (text || '').toString().trim().replace(/^['"]|['"]$/g, '');
}

