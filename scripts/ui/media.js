import { clean } from "../utils/text.js";
import { extractYouTubeID } from "../utils/video.js";

export function assignImageWithFallback(img, paths) {
    let i = 0;
    // Funcion para actualizar el path de la imagen cuando no se carge
    function next() {
        if (i >= paths.length) {
            img.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(`
                <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="700">
                    <rect width="100%" height="100%" fill="#23324b"/>
                    <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="34" fill="#dbe6ff">Imagen pendiente</text>
                </svg>
            `);
            img.onerror = null;
            return;
        }
        // 
        img.src = paths[i++];
    }
    // 
    img.onerror = next;
    // 
    next();
}


export function buildVideoNode(url) {
    const limpia = clean(url);
    if (!limpia) return '';
    const lower = limpia.toLowerCase();
    // Si es youtube
    if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
        const id = extractYouTubeID(limpia);
        if (id) {
            return `
                <div class="video-principal-wrap">
                    <iframe src="https://www.youtube.com/embed/${id}" 
                        title="Vídeo de la jugada" 
                        loading="lazy" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowfullscreen
                    ></iframe>
                </div>
            `;
        }
    }
    // Si es un video
    if( /\.(mp4|webm|ogg)(\?.*)?$/i.test(limpia) ){
        return `
            <div class="video-principal-wrap">
                <video controls preload="metadata" playsinline>
                    <source src="${escapeHtml(limpia)}">
                </video>
            </div>
        `;
    }
    // Si es tiktok
    if( lower.includes('tiktok.com') ){
        return `
            <div class="video-principal-wrap" style="display:flex;align-items:center;justify-content:center;padding:22px;box-sizing:border-box;background:linear-gradient(135deg,#0e1a2c,#1d3761);">
                <div style="text-align:center;color:#fff;max-width:420px;">
                    <div style="font-size:24px;font-weight:800;margin-bottom:10px;">Vídeo alojado en TikTok</div>
                    <a href="${escapeHtml(limpia)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:11px 18px;border-radius:10px;background:linear-gradient(90deg,#9b0f2e,#c61d44);color:#fff;text-decoration:none;font-weight:700;font-size:14px;">Ver vídeo en TikTok</a>
                </div>
            </div>`;
    }
    
    return `
        <div class="video-principal-wrap" style="display:flex;align-items:center;justify-content:center;color:white;padding:20px;text-align:center;">
            <div>
                <a href="${escapeHtml(limpia)}" target="_blank" rel="noopener noreferrer" style="color:#8eb8ff;font-weight:bold;">Abrir vídeo</a>
            </div>
        </div>
    `;
}

export function init(article) {
    const visor = article.querySelector('.visor-media');
    const btnMas = article.querySelector('.zoom-mas');
    const galeria = article.querySelector('.galeria-miniaturas');
    const btnMenos = article.querySelector('.zoom-menos');
    const btnReset = article.querySelector('.zoom-reset');
    const btnExpandir = article.querySelector('.zoom-expandir');

    let media = [];
    let escala = 1;
    let tipoActual = '';

    function apply() {
        const img = visor.querySelector('img');
        if (img) img.style.transform = `scale(${escala})`;
    }

    function updateButtons() {
        const show = tipoActual === 'imagen';
        [btnMas, btnMenos, btnReset, btnExpandir].forEach(b => b.classList.toggle('oculto', !show));
    }

    function render(i) {
        const item = media[i];
        // Verificar que no este vacio
        if( !item ) return;
        // Quitar clase activa
        [...galeria.children].forEach(m => m.classList.remove('activa'));
        // A;adir clase activa si existe el elemento
        if (galeria.children[i]) galeria.children[i].classList.add('activa');
        // Restablecer valor
        escala = 1;
        // 
        if (item.tipo === 'video') {
            tipoActual = 'video';
            visor.innerHTML = construirNodoVideo(item.url);
            updateButtons();
            return;
        }

        tipoActual = 'imagen';
        visor.innerHTML = '<img class="imagen-principal" alt="Jugada polémica">';
        //
        const img = visor.querySelector('img');

        assignImageWithFallback(img, item.rutas);
        //
        img.ondblclick = () => img.src && openModal(img.src);
        //
        apply();
        updateButtons();
    }

    btnMas.onclick = () => { if (tipoActual !== 'imagen') return; escala = Math.min(escala + 0.2, 4); apply(); };
    btnMenos.onclick = () => { if (tipoActual !== 'imagen') return; escala = Math.max(escala - 0.2, 1); apply(); };
    btnReset.onclick = () => { escala = 1; apply(); };
    btnExpandir.onclick = () => { const img = visor.querySelector('img'); if (img && img.src) openModal(img.src); };

    article.cargarMedia = function (items) {
        media = items || [];
        galeria.innerHTML = '';
        media.forEach((item, index) => {
            let mini;
            if (item.tipo === 'video') {
                mini = document.createElement('div');
                mini.className = 'miniatura miniatura-video';
                mini.innerHTML = '▶ Vídeo';
            } else {
                mini = document.createElement('img');
                mini.className = 'miniatura';
                mini.alt = 'Miniatura';
                assignImageWithFallback(mini, item.rutas);
            }
            if (index === 0) mini.classList.add('activa');
            mini.onclick = () => render(index);
            galeria.appendChild(mini);
        });
        galeria.style.display = media.length > 1 ? 'grid' : 'none';
        render(0);
    };
}