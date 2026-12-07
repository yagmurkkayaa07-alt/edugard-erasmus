'use client';
import {usePathname} from 'next/navigation';
import {useEffect,useRef} from 'react';
const sections=['about','partners','activities','resources','news','community','contact'];
export default function AnalyticsTracker({locale}){const path=usePathname(),last=useRef('');useEffect(()=>{if(!path||last.current===path)return;const parts=path.split('/').filter(Boolean),section=parts[1]||'home';if(parts[0]!==locale||!(section==='home'||sections.includes(section)))return;last.current=path;fetch('/api/analytics',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({event:'page_view',locale,section}),keepalive:true}).catch(()=>{})},[path,locale]);return null}
