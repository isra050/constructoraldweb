import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import Link from 'next/link';
import {Header} from '../components/header';
import './globals.css';
export const metadata:Metadata={title:{default:'Constructora LD C.A. | Construcción y remodelaciones',template:'%s | Constructora LD C.A.'},description:'Servicios de construcción, remodelación, mantenimiento, instalaciones y acabados. Consulta el alcance de tu próximo proyecto.'};
export default function Layout({children}:{children:ReactNode}){return <html lang="es"><body><a className="skip" href="#contenido">Saltar al contenido</a><Header/><main id="contenido">{children}</main><footer className="footer"><div><span className="brand-mark" aria-hidden="true"/><p>Constructora LD C.A.</p></div><div><Link href="/servicios">Servicios</Link><Link href="/proyectos">Proyectos</Link><Link href="/contacto">Contacto</Link></div><small>© Constructora LD C.A. {new Date().getFullYear()}</small></footer></body></html>}