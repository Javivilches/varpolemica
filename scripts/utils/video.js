export function extractYouTubeID(url) {
    try {
        const u = new URL(url);
        if (u.hostname.includes('youtu.be')) return u.pathname.replace('/', '').trim();
        if (u.searchParams.get('v')) return u.searchParams.get('v').trim();
        const p = u.pathname.split('/').filter(Boolean);
        const i = p.indexOf('embed');
        if (i !== -1 && p[i + 1]) return p[i + 1].trim();
        const s = p.indexOf('shorts');
        if (s !== -1 && p[s + 1]) return p[s + 1].trim();
    } catch { }
    return '';
}
