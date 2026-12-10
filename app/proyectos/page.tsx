import {pageMetadata,breadcrumbSchema} from '../../lib/seo';
import {JsonLd} from '../../components/json-ld';
import Link from 'next/link';
import Image from 'next/image';
import {getProjectPhotos} from '../../lib/project-photos';
import {experience} from '../../lib/content';
import {PageIntro,ContactBand,TechnicalIcon} from '../../components/sections';
export const metadata=pageMetadata('/proyectos');
export default function Page(){const photos=getProjectPhotos();const cover=photos.find(p=>p.file.startsWith('02-'))||photos[0];return <><JsonLd data={breadcrumbSchema([{name:'Proyectos',path:'/proyectos'}])}/><PageIntro index="Proyectos" title="Nuestro portafolio de obras" description="Conoce trabajos de construcción y revestimientos de Constructora LD a través de sus registros de obra."/><section className="section light"><div className="portfolio-feature"><Link href={experience.path} className="portfolio-cover" aria-label="Ver proyecto El Tijerazo, Sambil Maracaibo">{cover?<Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="(max-width: 800px) 90vw, 40vw"/>:<TechnicalIcon kind="layers"/>}</Link><div className="prose"><h2>El Tijerazo — Sambil Maracaibo</h2><p>{experience.description}</p><dl className="project-facts"><div><dt>Ubicación</dt><dd>{experience.location}</dd></div><div><dt>Tipo de inmueble</dt><dd>Local comercial</dd></div><div><dt>Trabajos</dt><dd>{experience.scope}</dd></div></dl><Link className="primary" href={experience.path}>Ver proyecto y fotografías ↗</Link></div></div></section><ContactBand/></>}