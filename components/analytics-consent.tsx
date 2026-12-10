'use client';
import {useEffect,useRef,useState} from 'react';
import {usePathname} from 'next/navigation';
import Link from 'next/link';
import {analyticsWindow,measurementId,readChoice,saveChoice,stopAnalytics,trackContact,clearAnalyticsCookies,type Choice} from '../lib/analytics';

const paths=new Set(['/','/nosotros','/servicios','/proyectos','/proyectos/el-tijerazo-sambil','/metodologia','/contacto','/aviso-legal','/privacidad','/servicios/construccion','/servicios/revestimientos','/servicios/remodelacion','/servicios/mantenimiento','/servicios/instalaciones','/servicios/impermeabilizacion','/servicios/acabados']);
const origin='https://constructorald.com';
const allowed=(path:string)=>paths.has(path)?path:'/pagina-no-encontrada';
function safeReferrer(){try{const ref=new URL(document.referrer);return ref.origin===origin?origin+allowed(ref.pathname):ref.origin+'/';}catch{return '';}}
const advertisingDenied={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'} as const;
export function AnalyticsConsent({enabled}:{enabled:boolean}){
  const pathname=usePathname()||'/';
  const [available,setAvailable]=useState(false);
  const [choice,setChoice]=useState<Choice|null>(null);
  const [show,setShow]=useState(false);
  const last=useRef('');
  const previous=useRef('');
  useEffect(()=>{
    if(!enabled||window.location.hostname!=='constructorald.com')return;
    setAvailable(true);
    const saved=readChoice();
    setChoice(saved);
    if(saved!=='accepted'){stopAnalytics();setShow(saved===null);}
  },[enabled]);
  useEffect(()=>{
    if(!available||choice!=='accepted')return;
    const w=analyticsWindow();
    const current=origin+allowed(pathname);
    const referrer=previous.current||safeReferrer();
    if(!w.__ldAnalyticsReady){
      w['ga-disable-G-25EKGMK08T']=false;
      w.dataLayer=w.dataLayer||[];
      w.gtag=function(){w.dataLayer!.push(arguments)};
      w.gtag('consent','default',{...advertisingDenied,analytics_storage:'denied'});
      w.gtag('consent','update',{...advertisingDenied,analytics_storage:'granted'});
      w.gtag('js',new Date());
      w.gtag('config',measurementId,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:15552000,cookie_update:false,page_location:current,page_referrer:referrer});
      const script=document.createElement('script');
      script.id='ld-ga4';script.async=true;
      script.src='https://www.googletagmanager.com/gtag/js?id='+measurementId;
      document.head.appendChild(script);
      w.__ldAnalyticsReady=true;
    }
    if(last.current!==current){
      w.gtag?.('set',{page_location:current,page_referrer:referrer});
      w.gtag?.('event','page_view',{send_to:measurementId,page_location:current,page_referrer:referrer,page_title:document.title});
      last.current=current;previous.current=current;
    }
  },[available,choice,pathname]);
  useEffect(()=>{
    if(!available||choice!=='accepted')return;
    function click(e:MouseEvent){if(!(e.target instanceof Element))return;const a=e.target.closest('a[href]');const href=a?.getAttribute('href')||'';if(href.startsWith('tel:'))trackContact('contact_click','phone');else if(href.startsWith('mailto:'))trackContact('contact_click','email');else if(/^https:\/\/(wa\.me|api\.whatsapp\.com)(\/|$)/i.test(href))trackContact('contact_click','whatsapp');}
    document.addEventListener('click',click,true);
    return ()=>document.removeEventListener('click',click,true);
  },[available,choice]);
  function choose(value:Choice){
    saveChoice(value);
    if(value==='rejected'){
      const wasLoaded=analyticsWindow().__ldAnalyticsReady;
      stopAnalytics();
      if(wasLoaded){window.location.reload();return;}
      clearAnalyticsCookies();
    }
    setChoice(value);setShow(false);
  }
  if(!available)return null;
  return <><button type="button" className="cookie-settings" onClick={()=>setShow(true)}>Preferencias de cookies</button>{show&&<aside className="analytics-consent" aria-labelledby="analytics-title"><div><p className="kicker">PRIVACIDAD</p><h2 id="analytics-title">Cookies de medición</h2><p>Con tu permiso utilizamos Google Analytics para conocer las visitas y mejorar el sitio. Puedes rechazarlo y seguir navegando con normalidad. <Link href="/privacidad">Política de privacidad</Link>.</p></div><div className="analytics-actions"><button type="button" onClick={()=>choose('rejected')}>Rechazar</button><button type="button" onClick={()=>choose('accepted')}>Aceptar analíticas</button>{choice!==null&&<button type="button" className="analytics-close" onClick={()=>setShow(false)}>Cerrar</button>}</div></aside>}</>;
}
