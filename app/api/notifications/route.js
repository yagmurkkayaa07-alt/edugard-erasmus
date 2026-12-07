import {NextResponse as R} from 'next/server';
import {cookies} from 'next/headers';
import {timingSafeEqual} from 'node:crypto';
import {session,site} from '../../../lib/backend';
import {notificationDb,deliver} from '../../../lib/notifications';
export const runtime='nodejs';export const dynamic='force-dynamic';export const maxDuration=60;
const out=(d,status=200)=>R.json(d,{status,headers:{'Cache-Control':'no-store'}});
function cron(req){const secret=process.env.CRON_SECRET;if(!secret)return false;const a=Buffer.from(req.headers.get('authorization')||''),b=Buffer.from('Bearer '+secret);return a.length===b.length&&timingSafeEqual(a,b)}
async function admin(q){return session(q,(await cookies()).get('__Host-edugard_admin')?.value)}
export async function GET(req){try{if(cron(req))return out(await deliver());const q=await notificationDb();if(!await admin(q))return out({error:'Access denied'},401);const counts=await q`SELECT status,count(*)::int AS count FROM edugard_deliveries GROUP BY status`;const campaigns=await q`SELECT c.content_id,p.title,p.locale,c.created_at,count(d.email)::int AS total,count(*) FILTER(WHERE d.status='sent')::int AS sent,count(*) FILTER(WHERE d.status IN ('queued','retry','sending'))::int AS pending,count(*) FILTER(WHERE d.status='review')::int AS review,count(*) FILTER(WHERE d.status='skipped')::int AS skipped FROM edugard_campaigns c JOIN edugard_content p ON p.id=c.content_id LEFT JOIN edugard_deliveries d ON d.content_id=c.content_id GROUP BY c.content_id,p.title,p.locale,c.created_at ORDER BY c.created_at DESC LIMIT 100`;return out({counts,campaigns,configured:!!process.env.CRON_SECRET&&!!process.env.RESEND_API_KEY})}catch{return out({error:'Notification service unavailable'},503)}}
export async function POST(req){if(![site,'https://www.edugarderasmus.com'].includes(req.headers.get('origin')))return out({error:'Invalid origin'},403);try{const q=await notificationDb();if(!await admin(q))return out({error:'Access denied'},401);return out(await deliver())}catch{return out({error:'Delivery unavailable'},503)}}
