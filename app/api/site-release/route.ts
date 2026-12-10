import {createHash} from 'node:crypto';
export const dynamic='force-dynamic';
export function GET(){
  const sha=process.env.VERCEL_GIT_COMMIT_SHA;
  return new Response(sha?createHash('sha256').update(sha).digest('hex'):'unavailable',{
    status:sha?200:503,
    headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex'}
  });
}
