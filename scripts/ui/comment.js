import { format as formatComments } from "../domain/comments.js";
import { getAll as getComments, create as addComment } from "../services/comments.service.js";

function render(article, comments, visibles) {
    const list = article.querySelector('.lista-comentarios');
    const counter = article.querySelector('.cabecera-comentarios p');
    list.innerHTML = '';
    counter.textContent = `${comments.length} comentarios`;

    comments.slice(0, visibles).forEach(c => {
        const div = document.createElement('div');
        div.className = 'comentario visible';
        div.innerHTML = `
            <div style="font-size:12px;color:#667791;font-weight:700;margin-bottom:4px;">
                ${escapeHtml(c.autor || 'Usuario')} ${c.created_at ? '· ' + escapeHtml(formatDate(c.created_at)) : ''}
            </div>
            ${escapeHtml(c.texto || '')}
        `;
        list.appendChild(div);
    });

    article.querySelector('.btn-ocultar').style.display = visibles > 0 ? 'inline-block' : 'none';
    article.querySelector('.btn-mostrar-inicial').style.display = comments.length > 0 && visibles === 0 ? 'inline-block' : 'none';
    article.querySelector('.btn-mostrar-mas').style.display = visibles > 0 && visibles < comments.length ? 'inline-block' : 'none';
}

export async function init(article, jugada) {
    const initial = formatComments(jugada);
    let online = [];

    try {
        online = await getComments('jugada', jugada.id);
    } catch (e) {
        online = [];
    }

    let visibles = 0;
    render(article, [...online, ...initial], visibles);

    const btnPublicar = article.querySelector('.boton-comentar');
    const btnInicial = article.querySelector('.btn-mostrar-inicial');
    const btnMas = article.querySelector('.btn-mostrar-mas');
    const btnOcultar = article.querySelector('.btn-ocultar');

    if( btnPublicar ){
        btnPublicar.onclick = async () => {
            const ta = article.querySelector('textarea');
            const txt = ta.value.trim();
            if (!txt) return;

            try {
                await addComment('jugada', txt, jugada.id);
                ta.value = '';
                online = await getComments('jugada', jugada.id);
                visibles = Math.max(visibles, 5);
                render(article, [...online, ...initial], visibles);
            } catch (e) {
                console.log("Error al crear comentario", e);
                alert('No se pudo guardar el comentario');
            }
        };
    }

    if (btnInicial) {
        btnInicial.onclick = () => {
            visibles = 5;
            render(article, [...online, ...initial], visibles);
        };
    }

    if (btnMas) {
        btnMas.onclick = () => {
            visibles += 5;
            render(article, [...online, ...initial], visibles);
        };
    }

    if (btnOcultar) {
        btnOcultar.onclick = () => {
            visibles = 0;
            render(article, [...online, ...initial], visibles);
        };
    }
}
