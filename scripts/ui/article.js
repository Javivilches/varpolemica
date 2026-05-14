import * as categoryDomain from '../domain/categories.js';
import * as commentDomain from '../domain/comments.js';
import * as commentsUI from './comment.js';
import * as mediaUI from './media.js';
import * as voteUI from './vote.js';

import { normalize, escapeHtml } from '../utils/text.js';

export function create(jugada) {
    const cat = categoryDomain.format(jugada.categoria);
    const article = document.createElement('section');
    const commentsInitial = commentDomain.format(jugada);

    article.className = 'bloque-jugada';
    article.dataset.id = jugada.id;
    article.dataset.jornada = jugada.jornada;
    article.dataset.equipo = jugada.equipoAfectado;
    article.dataset.competicion = jugada.competicion;
    article.dataset.tipo = normalize(jugada.categoria);

    article.innerHTML = `
        <div class="etiqueta-jornada">
            Jornada ${escapeHtml(jugada.jornada)}
        </div>
        <section class="jugada-principal">
            <div class="cabecera-jugada">
                <h2>${escapeHtml(jugada.pregunta)}</h2>
                <p>${escapeHtml(jugada.partido)} · Min ${escapeHtml(jugada.minuto)} · ${escapeHtml(jugada.competicion)}</p>
                <div class="badge-categoria">
                    ${escapeHtml(cat)} · ${escapeHtml(jugada.subtipo)}
                </div>
                <div class="meta-extra">
                    <strong>Equipo afectado:</strong> ${escapeHtml(jugada.equipoAfectado || '')}<br>
                    <strong>Árbitro:</strong> ${escapeHtml(jugada.arbitro || '')}<br>
                    <strong>VAR:</strong> ${escapeHtml(jugada.var || '')}
                </div>
            </div>
            <div class="zona-superior">
                <div>
                    <div class="imagen-jugada">
                        <div class="visor-media"></div>
                        <div class="zoom-controles">
                            <button class="zoom-btn zoom-mas" type="button">+</button>
                            <button class="zoom-btn zoom-menos" type="button">−</button>
                            <button class="zoom-btn zoom-reset" type="button">100%</button>
                            <button class="zoom-btn zoom-expandir" type="button">Ampliar</button>
                        </div>
                    </div>
                    <div class="galeria-miniaturas" style="display:none;"></div>
                    <div class="descripcion-jugada">
                        <strong>Tipo:</strong> ${escapeHtml(cat)}<br>
                        <strong>Decisión árbitro:</strong> ${escapeHtml(jugada.decision || '')}<br><br>
                        ${escapeHtml(jugada.descripcion || '')}
                    </div>
                </div>
                <div class="panel-votacion">
                    <div class="panel-votacion-top">
                        <h3>Vota la jugada</h3>
                        <p>${escapeHtml((jugada.pregunta || '').trim() || '¿Te pareció correcta la decisión arbitral?')}</p>
                    </div>
                    <div class="botones-voto">
                        <button class="btn-voto btn-voto-si" type="button">${escapeHtml(jugada.respuestaSi || 'Sí')}</button>
                        <button class="btn-voto btn-voto-no" type="button">${escapeHtml(jugada.respuestaNo || 'No')}</button>
                    </div>
                    <div class="mensaje-voto">Tu voto ya se guarda online.</div>
                    <div class="resultado-box">
                        <div class="resultado-cabecera">Sin votos todavía</div>
                        <div class="resumen-votos-bloques">
                            <div class="resumen-voto-card incorrecto">
                                <div class="resumen-voto-porcentaje porcentaje-incorrecto">0%</div>
                                <div class="resumen-voto-texto">Cree que se arbitró mal</div>
                                <div class="resumen-voto-detalle detalle-incorrecto">0 de 0 votos</div>
                                <div class="barra-resultado">
                                    <div class="barra-no barra-incorrecto" style="width:0%"></div>
                                </div>
                            </div>
                            <div class="resumen-voto-card correcto">
                                <div class="resumen-voto-porcentaje porcentaje-correcto">0%</div>
                                <div class="resumen-voto-texto">Cree que se arbitró bien</div>
                                <div class="resumen-voto-detalle detalle-correcto">0 de 0 votos</div>
                                <div class="barra-resultado">
                                    <div class="barra-si barra-correcto" style="width:0%"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section class="seccion-comentarios comentarios-box">
            <div class="cabecera-comentarios">
                <h3>Comentarios</h3>
                <p>${commentsInitial.length} comentarios</p>
            </div>
            <div class="cuerpo-comentarios">
                <textarea placeholder="Escribe tu comentario..."></textarea><br>
                <button class="boton-comentar" type="button">Publicar comentario</button>
                <button class="btn-mostrar-inicial" type="button">Mostrar comentarios</button>
                <div class="lista-comentarios"></div>
                <div class="mostrar-mas-wrap">
                    <button class="btn-mostrar-mas" type="button">Mostrar más comentarios</button>
                </div>
                <div class="ocultar-wrap">
                    <button class="btn-ocultar" type="button">Ocultar comentarios</button>
                </div>
            </div>
        </section>
    `;

    mediaUI.init(article);
    voteUI.init(article, jugada);
    commentsUI.init(article, jugada);
    
    return article;
}


