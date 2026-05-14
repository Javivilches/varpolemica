//import DecisionVarData from "../../index.js";
import * as articleUI from '../../ui/article.js';
import * as assetsDomain from '../../domain/assets.js';
import * as scoreBoardUI from '../../ui/scoreboard.js';

import { loadDataset } from '../../services/dataset.service.js';

async function initializePage(){
    try {
        const data = await loadDataset()
        const jugadas = [...data.jugadas].sort((a, b) =>
            (parseInt(b.jornada) || 0) - (parseInt(a.jornada) || 0) ||
            (parseInt((b.minuto || '').match(/\d+/)?.[0] || 0)) - (parseInt((a.minuto || '').match(/\d+/)?.[0] || 0))
        );
        // Verificar que existan jugadas
        if( !jugadas.length ){
            ultimasJugadasContainer.innerHTML = '<div class="caja-error">No hay jugadas disponibles.</div>';
            // Renderizar tablero
            scoreBoardUI.render(data.resumenBloques || []);
            return;
        }

        const ultimaJornada = Math.max(...jugadas.map(j => parseInt(j.jornada) || 0));
        const jugadasUltimaJornada = jugadas.filter(j => (parseInt(j.jornada) || 0) === ultimaJornada);

        ultimasJugadasContainer.innerHTML = '';

        for( const j of jugadasUltimaJornada ){
            const article = articleUI.create(j);
            const media = [];

            try {
                const v1 = await assetsDomain.retrieveFirstAvailable(assetsDomain.getVideoSlugPaths(j.jornada, j.slugVideo));
                const v2 = await assetsDomain.retrieveFirstAvailable(assetsDomain.getVideoSlugPaths(j.jornada, j.slugVideo2));

                if (v1) media.push({ tipo: 'video', url: v1 });
                if (v2) media.push({ tipo: 'video', url: v2 });

                [j.slugImagen, j.slugImagen2, j.slugImagen3, j.slugImagen4, j.slugImagen5]
                    .filter(Boolean)
                    .forEach(slug => media.push({ tipo: 'imagen', rutas: rutasImagenSlug(j.jornada, slug) }));

                if (!media.length) media.push({ tipo: 'imagen', rutas: [] });

                article.cargarMedia(media);
            } catch (e) {
                article.cargarMedia([{ tipo: 'imagen', rutas: [] }]);
            }

            ultimasJugadasContainer.appendChild(article);
        }
        // Renderizar tablero
        scoreBoardUI.render(data.resumenBloques || []);
    } catch (error) {
        console.error(e);
        ultimasJugadasContainer.innerHTML = '<div class="caja-error">No se pudieron cargar las jugadas de la última jornada.</div>';
        const box = document.getElementById("marcadorGlobal");
        if (box) {
            box.outerHTML = '<div class="caja-error">No se pudo cargar el marcador global.</div>';
        }
    }
}

initializePage();