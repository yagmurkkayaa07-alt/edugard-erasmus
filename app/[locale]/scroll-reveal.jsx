'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
const publicRoutes=new Set(['about','partners','activities','resources','news','community','contact','certificates']);
const candidates='main section, main article, main .activity-category-card, main .resource-card, main .partner-card, main .published-card, main .contact-partner-panel, main .contact-faq details, .site-footer .footer-shell';
const headings=':scope > h2,:scope > .objective-heading,:scope > .journey-heading';
const excluded='.edu-admin,.edu-account,[hidden],.ad-particles,.partner-particles';
export default function ScrollReveal(){const path=usePathname();useEffect(()=>{
const route=path?.split('/').filter(Boolean)[1];if(route&&!publicRoutes.has(route))return;if(!('IntersectionObserver' in window)||!window.matchMedia||!Element.prototype.animate)return;
const media=window.matchMedia('(prefers-reduced-motion: reduce)');if(media.matches)return;
const seen=new WeakSet(),pending=new Set(),running=new Map();let observer,mutation,frame=0;
const paused=el=>media.matches||!!el.closest('.activities-paused,.partners-paused,.motion-paused,[data-motion-paused="true"]')||!!document.querySelector('.ad-stop:checked');
function reveal(el,immediate=false){const r=el.getBoundingClientRect();if(!pending.has(el))return;pending.delete(el);observer.unobserve(el);if(paused(el)||r.bottom<=0||r.top>=window.innerHeight)return;if(immediate)return;
const compact=window.innerWidth<700,blur=compact?8:15;
const a=el.animate([{opacity:.16,filter:'blur('+blur+'px)',translate:'0 22px',scale:'.99'},{offset:.42,opacity:.65,filter:'blur(5px)',translate:'0 9px',scale:'1'},{opacity:1,filter:'blur(0px)',translate:'0 0',scale:'1'}],{duration:compact?950:1250,easing:'cubic-bezier(.16,1,.3,1)',fill:'none'});
running.set(el,a);a.onfinish=a.oncancel=()=>running.delete(el)}
observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)reveal(e.target)}},{threshold:0,rootMargin:'0px 0px -12% 0px'});
function register(el){if(seen.has(el)||el.closest(excluded))return;seen.add(el);const r=el.getBoundingClientRect();if(r.height<20||r.width<20||r.top<window.innerHeight-12)return;pending.add(el);observer.observe(el)}
function scan(){frame=0;for(const el of document.querySelectorAll(candidates)){if(seen.has(el)||el.closest(excluded)||el.matches('.hero,.activity-hero,.partners-hero,.ad-page-banner,.journal-article-heading'))continue;
if(el.matches('section')&&el.querySelector('article,.activity-category-card,.resource-card,.partner-card,.published-card,.contact-faq details')){seen.add(el);for(const h of el.querySelectorAll(headings))register(h);continue}if([...pending].some(parent=>parent!==el&&parent.contains(el)))continue;register(el)}}
function queue(){if(!frame)frame=requestAnimationFrame(scan)}
function hover(e){const target=e.target;if(!(target instanceof Element))return;for(const el of pending){if(el.contains(target)){reveal(el);break}}}
function focus(e){const target=e.target;if(!(target instanceof Element))return;for(const el of pending)if(el.contains(target))reveal(el,true);for(const [el,a] of running)if(el.contains(target))a.cancel()}
function stopMotion(){for(const [el,a] of running)if(paused(el))a.cancel()}
media.addEventListener?.('change',stopMotion);document.addEventListener('change',stopMotion);document.addEventListener('click',stopMotion);document.addEventListener('pointerover',hover,{passive:true});document.addEventListener('focusin',focus);
mutation=new MutationObserver(queue);mutation.observe(document.body,{childList:true,subtree:true});scan();
return()=>{observer.disconnect();mutation.disconnect();if(frame)cancelAnimationFrame(frame);for(const a of running.values())a.cancel();media.removeEventListener?.('change',stopMotion);document.removeEventListener('change',stopMotion);document.removeEventListener('click',stopMotion);document.removeEventListener('pointerover',hover);document.removeEventListener('focusin',focus)}
},[path]);return null}
