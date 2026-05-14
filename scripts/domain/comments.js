export function format(j) {
    const items = [
        { texto: j.comentario1, autor: j.usuariocomentario1, fecha: j.fechacomentario1 },
        { texto: j.comentario2, autor: j.usuariocomentario2, fecha: j.fechacomentario2 },
        { texto: j.comentario3, autor: j.usuariocomentario3, fecha: j.fechacomentario3 },
        { texto: j.comentario4, autor: j.usuariocomentario4, fecha: j.fechacomentario4 },
        { texto: j.comentario5, autor: j.usuariocomentario5, fecha: j.fechacomentario5 }
    ];

    return items
        .filter(x => (x.texto || '').trim() !== '')
        .map(x => ({
            texto: x.texto,
            autor: (x.autor || '').trim() || 'Usuario',
            created_at: x.fecha || null,
        }));
}