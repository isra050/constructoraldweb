import {pageMetadata,breadcrumbSchema} from '../../lib/seo';
import {JsonLd} from '../../components/json-ld';
import {ServiceGrid,PageIntro,ContactBand} from '../../components/sections';
export const metadata=pageMetadata('/servicios');
export default function Page(){return <><JsonLd data={breadcrumbSchema([{name:'Servicios',path:'/servicios'}])}/><PageIntro index="SERVICIOS" title="Servicios de construcción y revestimientos." description="Conoce las áreas de trabajo y consulta las necesidades específicas de tu proyecto."/><section className="section light"><ServiceGrid/></section><ContactBand/></>}