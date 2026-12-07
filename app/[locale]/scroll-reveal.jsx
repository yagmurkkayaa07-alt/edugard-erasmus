'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
const publicRoutes=new Set(['about','partners','activities','resources','news','community','contact','certificates']);
const selector='main section, main article, main .activity-category-card, main .resource-card, main .partner-card, main .published-card, main .contact-partner-panel, main .contact-faq details, .site-footer .footer-shell';
export default function ScrollReveal(){const path=usePathname();useEffect(()=>{const route=path?.split('/').filter(Boolean)[1];if(route&&!publicRoutes.has(route))return;if(!('IntersectionObserver' in window)||!window.matchMedia||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const tracked=new WeakSet(),observed=new Set(),animations=new Map();let observer,mutation,frame=0;
const paused=el=>!!el.closest('.activities-paused,.partners-paused,.motion-paused,[data-motion-paused="true"]')||!!document.querySelector('.ad-stop:checked');
observer=new IntersectionObserver(entries=>{for(const entry of entries){if(!entry.isIntersecting)continue;const el=entry.target;observer.unobserve(el);observed.delete(el);if(paused(el)||window.matchMedia('(prefers-reduced-motion: reduce)').matches||typeof el.animate!=='function')continue;const r=el.getBoundingClientRect();if(r.bottom<0||r.top<0)continue;const index=Array.from(el.parentElement?.children||[]).filter(n=>n.matches(selector)).indexOf(el);const delay=Math.min(3,Math.max(0,index))*65;const a=el.animate([{opacity:.68,translate:'0 16px'},{opacity:1,translate:'0 0'}],{duration:620,delay,easing:'cubic-bezier(.22,1,.36,1)',fill:'none'});animations.set(el,a);a.onfinish=a.oncancel=()=>animations.delete(el)}},{threshold:0,rootMargin:'0px 0px -18px 0px'});
function scan(){frame=0;for(const el of document.querySelectorAll(selector)){if(tracked.has(el)||el.closest('.edu-admin,.edu-account,[hidden],.ad-particles,.partner-particles')||el.matches('.hero,.activity-hero,.partners-hero,.ad-page-banner,.journal-article-heading'))continue;tracked.add(el);const r=el.getBoundingClientRect();if(r.height<30||r.width<30||r.top<window.innerHeight-18)continue;
// Animate cards individually; avoid animating a large parent and its descendants simultaneously.
if(el.matches('section')&&el.querySelector('article')){for(const heading of el.querySelectorAll(':scope > h2,:scope > .objective-heading,:scope > .journey-heading'))if(!tracked.has(heading)){tracked.add(heading);if(heading.getBoundingClientRect().top>=window.innerHeight-18){observed.add(heading);observer.observe(heading)}}continue;}
observed.add(el);observer.observe(el)}}
function queue(){if(!frame)frame=requestAnimationFrame(scan)}
function stopMotion(){for(const [el,a] of animations)if(paused(el)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)a.cancel()}
const media=window.matchMedia('(prefers-reduced-motion: reduce)');media.addEventListener?.('change',stopMotion);document.addEventListener('change',stopMotion);document.addEventListener('click',stopMotion);
mutation=new MutationObserver(queue);const root=document.querySelector('main')||document.body;mutation.observe(root,{childList:true,subtree:true});scan();
return()=>{observer.disconnect();mutation.disconnect();if(frame)cancelAnimationFrame(frame);for(const a of animations.values())a.cancel();media.removeEventListener?.('change',stopMotion);document.removeEventListener('change',stopMotion);document.removeEventListener('click',stopMotion)}},[path]);return null}
