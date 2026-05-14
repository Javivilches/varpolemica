import { loadDataset } from "../services/dataset.service.js";
import { getCurrentUser } from "../services/auth.service.js";
import { getByUserID as getVoteByUserID, create as createVote } from "../services/votes.service.js";

let currentUser = null;

function update(article, jugada) {
    const votosSi = Number(jugada.votosSi || 0);
    const votosNo = Number(jugada.votosNo || 0);
    //
    const total = votosSi + votosNo;
    const porcentajeSi = total ? Math.round(votosSi * 100 / total) : 0;
    const porcentajeNo = total ? 100 - porcentajeSi : 0;

    const barraIncorrecto = article.querySelector('.barra-incorrecto');
    const barraCorrecto = article.querySelector('.barra-correcto');

    if (barraIncorrecto) barraIncorrecto.style.width = `${porcentajeNo}%`;
    if (barraCorrecto) barraCorrecto.style.width = `${porcentajeSi}%`;

    article.querySelector('.porcentaje-incorrecto').textContent = `${porcentajeNo}%`;
    article.querySelector('.porcentaje-correcto').textContent = `${porcentajeSi}%`;
    article.querySelector('.detalle-incorrecto').textContent = `${votosNo} de ${total} votos`;
    article.querySelector('.detalle-correcto').textContent = `${votosSi} de ${total} votos`;
    article.querySelector('.resultado-cabecera').textContent = total ? `${total} votos totales` : 'Sin votos todavía';

    const prev = getVoteByUserID(jugada.id, currentUser?.id);
    article.querySelector('.mensaje-voto').textContent = prev ? `Has votado que se arbitró ${prev === 'si' ? 'bien' : 'mal'}.` : 'Tu voto ya se guarda online.';
}

export async function init(article, jugada) {
    // Cargar usuario actual
    currentUser = await getCurrentUser();
    // Actualizar Elementos de articulo
    update(article, jugada);
    //
    async function send(v) {
        // Verificar si ya tiene voto
        if( getVoteByUserID(jugada.id, currentUser.id) ){
            alert('De momento solo se permite un voto por navegador en esta primera versión.');
            return;
        }
        // Agregar voto
        try {
            await createVote(jugada.id, v, currentUser.id);
            // Recargar data
            const data = await loadDataset();
            const actual = data.jugadas.find(x => x.id === jugada.id);
            // Buscar jugada actual
            if( actual ) {
                Object.assign(jugada, actual);
                update(article, jugada);
            }
        } catch (e) {
            alert('No se pudo registrar el voto');
        }
    }

    article.querySelector('.btn-voto-si').onclick = () => send('si');
    article.querySelector('.btn-voto-no').onclick = () => send('no');
}
