import { clean } from '../utils/text.js';
import { removeDuplicates } from '../utils/array.js';
import { getFolderVariants } from './rounds.js';

export function getImageSlugPaths(round, rawSlug) { 
    return buildPaths(round, rawSlug, (slug, folders) => {
        const exts = ['png', 'jpg', 'jpeg', 'webp', 'PNG', 'JPG', 'JPEG', 'WEBP']; 
        const paths = []; 
        // Iterar bases
        for( const b of ['Imagenes', 'imagenes'] ){ 
            for(const c of folders) { 
                for (const e of exts) { 
                    paths.push(`${b}/${c}/${encodeURIComponent(slug)}.${e}`); 
                } 
            } 
        } 
        return removeDuplicates(paths); 
    })
}

export function getVideoSlugPaths(round, rawSlug) { 
    return buildPaths(round, rawSlug, (slug, folders) => {
        const paths = []; 
        // Iterar bases
        for( const b of ['Videos', 'videos'] ){ 
            for( const c of folders ){ 
                paths.push(`${b}/${c}/${encodeURIComponent(slug)}.txt`); 
                paths.push(`${b}/${c}/${encodeURIComponent(slug)}.TXT`); 
            } 
        } 
        return removeDuplicates(paths); 
    })
}

function buildPaths(round, slug, callback){
    const s = clean(slug); 
    // Verificar que no este vacio
    if( !s ){
        return [];
    }; 
    // Ejecutar funcion
    return callback(s, getFolderVariants(round))
}

export async function retrieveFirstAvailable(paths){
    for(const path of paths) {
        try {
            const resp = await fetch(path, { cache: 'no-store' });
            // Si la respuesta y es exitosa retornar el contenido
            if( resp.ok ){
                const txt = (await resp.text()).trim();
                if (txt) return txt;
            }
        } catch( e ){}
    }
    return '';
}