import {existsSync} from 'node:fs';
import {join} from 'node:path';
const photos=[
 {file:'01-adecuacion-comercial.webp',title:'Adecuación comercial',alt:'Vista interior de un local comercial con superficies y divisiones en proceso de adecuación'},
 {file:'02-obra-en-proceso.webp',title:'Obra en proceso',alt:'Vista del local con materiales y trabajadores durante la intervención'},
 {file:'03-trabajos-en-revestimiento.webp',title:'Trabajos en revestimiento',alt:'Trabajador realizando labores sobre un revestimiento interior de apariencia de madera'},
 {file:'04-detalle-interior.webp',title:'Detalle interior',alt:'Detalle de las superficies y del techo interior del local comercial'},
 {file:'05-vista-del-local.webp',title:'Vista general del local',alt:'Vista del espacio comercial con sus superficies interiores'}
] as const;
export function getProjectPhotos(){return photos.filter(p=>existsSync(join(process.cwd(),'public','images',p.file))).map(p=>({...p,src:'/images/'+p.file,width:368,height:656}))}
