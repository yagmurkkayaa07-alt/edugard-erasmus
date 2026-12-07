import {seo} from '../../../lib/seo';
import ResourceSharing from './resource-sharing';
import PublishedContent from './published-content';
import ContactPage from './contact-page';
import CommunityPage from './community-page';
import NewsPage from './news-page';
import ResourcesPage from './resources-page';
import ActivitiesPage from './activities-page';
import PartnersPage from './partners-page';
import AboutPage from './about-page';
import {notFound} from 'next/navigation';import {content} from '../../../lib/content';
const routes=['about','partners','activities','resources','news','community','contact'];
const titles={en:['About','Partners','Activities','Resources','News','Community','Contact'],tr:['Hakkında','Ortaklar','Faaliyetler','Kaynaklar','Haberler','Topluluk','İletişim'],pl:['O projekcie','Partnerzy','Działania','Zasoby','Aktualności','Społeczność','Kontakt'],fr:['À propos','Partenaires','Activités','Ressources','Actualités','Communauté','Contact'],it:['Il progetto','Partner','Attività','Risorse','Notizie','Comunità','Contatti'],hu:['A projektről','Partnerek','Tevékenységek','Források','Hírek','Közösség','Kapcsolat'],pt:['Sobre','Parceiros','Atividades','Recursos','Notícias','Comunidade','Contacto']};
export function generateStaticParams(){return routes.map(section=>({section}))}
export default async function SectionPage({params}){const {locale,section}=await params;const t=content[locale];const i=routes.indexOf(section);if(!t||i<0)notFound();if(section==='about')return <AboutPage locale={locale}/>;if(section==='activities')return <><ActivitiesPage locale={locale}/><PublishedContent locale={locale} kind="activity"/></>;if(section==='resources')return <><ResourcesPage locale={locale}/><PublishedContent locale={locale} kind="resource"/><ResourceSharing locale={locale} libraryOnly/></>;if(section==='news')return <><NewsPage locale={locale}/><PublishedContent locale={locale} kind="news"/><PublishedContent locale={locale} kind="newsletter"/></>;if(section==='community')return <CommunityPage locale={locale}/>;if(section==='contact')return <ContactPage locale={locale}/>;if(section==='partners')return <PartnersPage locale={locale}/>;return <><main id="main" className="inner-page"><div className="inner-banner"><p className="eyebrow">EDUGARD / {titles[locale][i]}</p><h1>{titles[locale][i]}</h1><p>{section==='about'?t[2]:section==='partners'?t[12]:t[13]}</p></div><section className="inner-content">{section==='partners'?<div className="flags">{['🇵🇱','🇹🇷','🇫🇷','🇮🇹','🇭🇺','🇵🇹'].map(f=><span key={f}>{f}</span>)}</div>:section==='resources'?<div className="cards">{[8,9,10].map(k=><article key={k}><h3>{t[k]}</h3><p>{t[11]}</p></article>)}</div>:<p>{section==='about'?t[7]:t[11]}</p>}<a className="cta" href={'/'+locale}>{titles[locale][0]} ↗ EDUGARD</a></section></main></>}

export async function generateMetadata({params}){const {locale,section}=await params;return seo(locale,'/'+section)}
