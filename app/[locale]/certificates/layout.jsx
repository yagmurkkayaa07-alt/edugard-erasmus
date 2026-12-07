import {seo} from '../../../lib/seo';
export async function generateMetadata({params}){const {locale}=await params;return seo(locale,'/certificates')}
export default function Layout({children}){return children}
