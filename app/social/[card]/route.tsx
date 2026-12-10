import {ImageResponse} from 'next/og';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import sharp from 'sharp';
export const dynamic='force-static';
export const runtime='nodejs';
export const dynamicParams=false;
export function generateStaticParams(){return [{card:'constructora-ld-v1.jpg'},{card:'el-tijerazo-v1.jpg'}]}
async function dataImage(file:string,w:number,h:number,background:string){
 const input=await readFile(join(process.cwd(),'public',file));
 const image=await sharp(input).resize(w,h,{fit:'contain',background}).flatten({background}).png().toBuffer();
 return 'data:image/png;base64,'+image.toString('base64');
}
export async function GET(_request:Request,{params}:{params:Promise<{card:string}>}){
 const {card}=await params;
 if(card!=='constructora-ld-v1.jpg'&&card!=='el-tijerazo-v1.jpg')return new Response('Not found',{status:404});
 const project=card==='el-tijerazo-v1.jpg';
 const logo=project?'':await dataImage('brand/lockup-original.webp',600,365,'#ffffff');
 const photo=project?await dataImage('images/02-obra-en-proceso.webp',400,630,'#0c2c43'):'';
 const image=new ImageResponse(
 <div style={{display:'flex',width:'100%',height:'100%',background:'#ffffff',color:'#0c2c43',position:'relative',fontFamily:'sans-serif'}}>
 {project?<><div style={{display:'flex',flexDirection:'column',width:800,height:630,padding:'52px 70px',justifyContent:'center',background:'#0c2c43',color:'#ffffff'}}>
 <div style={{display:'flex',fontSize:24,color:'#e4b52e',marginBottom:26}}>CONSTRUCTORA LD C.A.</div>
 <div style={{display:'flex',fontSize:64,fontWeight:700,letterSpacing:-2}}>El Tijerazo</div><div style={{display:'flex',fontSize:43,marginTop:12}}>Sambil Maracaibo</div>
 <div style={{display:'flex',height:5,width:92,background:'#e4b52e',margin:'34px 0'}}/>
 <div style={{display:'flex',fontSize:28}}>Construcción y revestimientos</div><div style={{display:'flex',fontSize:22,marginTop:26,color:'#e4b52e'}}>constructorald.com</div>
 </div><img src={photo} width={400} height={630} alt="Obra en proceso"/></>:<>
 <div style={{display:'flex',position:'absolute',left:0,top:0,width:1200,height:12,background:'#e4b52e'}}/>
 <div style={{display:'flex',flexDirection:'column',width:1200,height:544,alignItems:'center',justifyContent:'center',paddingTop:10}}>
 <img src={logo} width={600} height={365} alt="Constructora LD"/>
 <div style={{display:'flex',fontSize:29,fontWeight:600,color:'#0c2c43'}}>Construcción y revestimientos</div>
 <div style={{display:'flex',fontSize:23,marginTop:12,color:'#07547d'}}>Maracaibo, Zulia, Venezuela</div>
 </div><div style={{display:'flex',position:'absolute',bottom:0,left:0,width:1200,height:86,background:'#0c2c43',color:'#ffffff',alignItems:'center',justifyContent:'center',fontSize:29}}>constructorald.com</div></>}
 </div>,{width:1200,height:630});
 const jpeg=await sharp(Buffer.from(await image.arrayBuffer())).jpeg({quality:84,mozjpeg:true}).toBuffer();
 return new Response(new Uint8Array(jpeg),{headers:{'Content-Type':'image/jpeg','Cache-Control':'public, max-age=86400, s-maxage=604800','X-Robots-Tag':'noindex'}});
}
