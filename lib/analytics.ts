// Only explicitly approved event names and non-personal parameters.
export const measurementId='G-25EKGMK08T';
export const consentKey='ld-analytics-consent-v1';
export type Choice='accepted'|'rejected';
export type Channel='phone'|'email'|'whatsapp';
type AnalyticsWindow=Window & {
  dataLayer?: unknown[];
  gtag?: (...args:unknown[])=>void;
  __ldAnalyticsReady?:boolean;
  'ga-disable-G-25EKGMK08T'?:boolean;
};
export function analyticsWindow(){return window as AnalyticsWindow}
export function readChoice():Choice|null {
  try {const value=JSON.parse(localStorage.getItem(consentKey)||'null');if(value&&(value.choice==='accepted'||value.choice==='rejected')&&typeof value.until==='number'&&value.until>Date.now())return value.choice;}catch{}
  return null;
}
export function saveChoice(choice:Choice){try{localStorage.setItem(consentKey,JSON.stringify({choice,until:Date.now()+180*86400000}))}catch{}}
export function clearAnalyticsCookies(){
  for(const pair of document.cookie.split(';')){const name=pair.split('=')[0].trim();if(name==='_ga'||name.startsWith('_ga_')||name==='_gid'||name.startsWith('_gat')){for(const domain of ['', '; Domain=constructorald.com','; Domain=.constructorald.com'])document.cookie=name+'=; Max-Age=0; Path=/; SameSite=Lax; Secure'+domain;}}
}
export function stopAnalytics(){const w=analyticsWindow();w['ga-disable-G-25EKGMK08T']=true;w.__ldAnalyticsReady=false;clearAnalyticsCookies();}
export function trackContact(name:'contact_click'|'quote_prepare',channel:Channel){const w=analyticsWindow();if(w.__ldAnalyticsReady&&!w['ga-disable-G-25EKGMK08T'])w.gtag?.('event',name,{contact_channel:channel,send_to:measurementId});}
