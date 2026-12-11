import type {Metadata} from 'next';
import {services} from './content';
import {company,contactEmail} from './company';

export const siteName=company.brand;
export const alternateSiteName='Constructora LD';
export const siteUrl=(process.env.NEXT_PUBLIC_SITE_URL||'https://constructorald.com').replace(/\/+$/,'');
export const indexable=process.env.VERCEL_ENV==='production'||(!process.env.VERCEL_ENV&&process.env.SITE_ALLOW_INDEXING==='true');
export const socialImage='/social/constructora-ld-v1.jpg';
export const homeDescription='Constructora LD C.A., empresa venezolana de construcción en Maracaibo, Zulia. Obras, revestimientos, remodelaciones y acabados para espacios comerciales y residenciales.';

export const pages={
  '/':{title:'Constructora LD C.A. | Constructora en Maracaibo, Venezuela',description:homeDescription,label:'Inicio'},
  '/nosotros':{title:'Nosotros | Constructora LD C.A. de Maracaibo',description:'Conoce el perfil empresarial de Constructora LD C.A., su experiencia en construcción y revestimientos y su enfoque de trabajo.',label:'Nosotros'},
  '/servicios':{title:'Servicios de construcción en Maracaibo | Constructora LD',description:'Explora las especialidades de Constructora LD C.A.: construcción, revestimientos, remodelaciones y soluciones para la adecuación de espacios.',label:'Servicios'},
  '/proyectos':{title:'Proyectos de construcción | Constructora LD C.A.',description:'Portafolio de obras de Constructora LD en Maracaibo, incluyendo trabajos de construcción y revestimientos en El Tijerazo, Sambil.',label:'Proyectos'},
  '/proyectos/el-tijerazo-sambil':{title:'El Tijerazo, Sambil Maracaibo | Constructora LD',description:'Registro fotográfico de trabajos de construcción y revestimientos de Constructora LD en el local comercial El Tijerazo, Sambil Maracaibo.',label:'El Tijerazo'},
  '/metodologia':{title:'Metodología de construcción y ejecución de obra | Constructora LD C.A.',description:'Conoce las etapas de diagnóstico, propuesta, planificación y ejecución de obra de Constructora LD C.A. y cómo preparar tu solicitud.',label:'Metodología'},
  '/contacto':{title:'Presupuestos de construcción en Maracaibo | Constructora LD',description:'Consulta el alcance de tus trabajos de construcción, revestimientos o adecuación de espacios y prepara tu solicitud de presupuesto con Constructora LD C.A.',label:'Contacto'},
  '/aviso-legal':{title:'Aviso legal | Constructora LD C.A.',description:'Identificación empresarial y condiciones de uso del sitio de Constructora LD.',label:'Aviso legal'},
  '/privacidad':{title:'Política de privacidad | Constructora LD C.A.',description:'Información sobre el tratamiento de datos y el formulario de contacto.',label:'Privacidad'}
} as const;
const serviceDescriptions:Record<string,string>={
 construccion:'Consulta trabajos de construcción y adecuación de espacios comerciales y residenciales. Conoce las actividades y solicita una propuesta con Constructora LD C.A.',
 revestimientos:'Consulta la instalación y renovación de revestimientos en interiores y exteriores, preparación de superficies y terminaciones con Constructora LD C.A.',
 remodelacion:'Conoce soluciones de remodelación y adecuación de espacios existentes, planificación de intervenciones y acabados con Constructora LD C.A.',
 mantenimiento:'Consulta necesidades de mantenimiento preventivo y correctivo para espacios e instalaciones con Constructora LD C.A.',
 instalaciones:'Consulta trabajos de adecuación eléctrica y sanitaria, evaluación de instalaciones y alcance de intervención con Constructora LD C.A.',
 impermeabilizacion:'Conoce soluciones de impermeabilización, evaluación de humedad y preparación de superficies con Constructora LD C.A.',
 acabados:'Consulta trabajos de pintura, preparación de superficies y acabados interiores y exteriores con Constructora LD C.A.'
};
export function absoluteUrl(path:string){return new URL(path,siteUrl+'/').toString()}
export function pageMetadata(path:keyof typeof pages):Metadata {const p=pages[path];return buildMetadata(path,p.title,p.description)}
export function serviceMetadata(slug:string):Metadata {const s=services.find(s=>s.slug===slug);if(!s)return {title:'Servicio no encontrado',robots:{index:false,follow:false}};const m=buildMetadata('/servicios/'+slug,s.name+' en Maracaibo | Constructora LD',serviceDescriptions[slug]||s.description);return m}
function buildMetadata(path:string,title:string,description:string):Metadata {
 const project=path==='/proyectos/el-tijerazo-sambil';
 const image=project?'/social/el-tijerazo-v1.jpg':socialImage;
 const socialTitle=path==='/'?'Constructora LD C.A. | Maracaibo, Venezuela':title;
 const socialDescription=path==='/'?'Construcción, revestimientos, remodelaciones y acabados en Maracaibo. Conoce nuestros servicios y proyectos.':description;
 return {
 title:{absolute:title},description,alternates:{canonical:absoluteUrl(path)},robots:{index:indexable,follow:true},
 openGraph:{type:'website',locale:'es_VE',siteName,title:socialTitle,description:socialDescription,url:absoluteUrl(path),images:[{url:absoluteUrl(image),secureUrl:absoluteUrl(image),width:1200,height:630,type:'image/jpeg',alt:project?'El Tijerazo, Sambil Maracaibo — registro de obra':siteName+' — Maracaibo, Venezuela'}]},
 twitter:{card:'summary_large_image',title:socialTitle,description:socialDescription,images:[absoluteUrl(image)]}
}}
export const allPaths=[...Object.keys(pages),...services.map(s=>'/servicios/'+s.slug)];
export const organizationId=absoluteUrl('/#organization');
export const homePageId=absoluteUrl('/#webpage');
export const organizationSchema={'@context':'https://schema.org','@type':['Organization','GeneralContractor'],'@id':organizationId,name:siteName,alternateName:alternateSiteName,legalName:company.legalName,taxID:company.rif,telephone:company.phone,email:contactEmail,address:{'@type':'PostalAddress',addressLocality:company.city,addressRegion:company.region,addressCountry:'VE'},areaServed:{'@type':'AdministrativeArea',name:company.region,containedInPlace:{'@type':'Country',name:company.country}},url:absoluteUrl('/'),logo:{'@type':'ImageObject',url:absoluteUrl('/brand/lockup-original.webp')},description:homeDescription};
export const homePageSchema={'@context':'https://schema.org','@type':'WebPage','@id':homePageId,url:absoluteUrl('/'),name:pages['/'].title,description:homeDescription,inLanguage:'es-VE',isPartOf:{'@id':absoluteUrl('/#website')},about:{'@id':organizationId},mainEntity:{'@id':organizationId}};
export const websiteSchema={'@context':'https://schema.org','@type':'WebSite','@id':absoluteUrl('/#website'),url:absoluteUrl('/'),name:siteName,alternateName:alternateSiteName,inLanguage:'es-VE',publisher:{'@id':organizationId}};
export function breadcrumbSchema(items:{name:string,path:string}[]){return {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{name:'Inicio',path:'/'},...items].map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:absoluteUrl(item.path)}))}}
