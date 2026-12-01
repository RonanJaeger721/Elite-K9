import type { Metadata } from 'next';
import {Manrope,Inter} from 'next/font/google';
import {Navbar,Footer} from '@/components/site';
import {company} from '@/lib/content';
import './globals.css';
const heading=Manrope({subsets:['latin'],variable:'--font-heading',display:'swap'});
const body=Inter({subsets:['latin'],variable:'--font-body',display:'swap'});
export const metadata:Metadata={...(company.origin?{metadataBase:new URL(company.origin)}:{}),title:{default:'Elite K9 Solutions Zimbabwe | Dog Training Harare',template:'%s | Elite K9 Zimbabwe'},description:'Explore dog obedience, puppy training, behaviour development, handler training and canine care in Harare. Request a consultation with Elite K9 Solutions Zimbabwe.',icons:{icon:'/brand/favicon.ico',apple:'/brand/apple-touch-icon.png'},openGraph:{type:'website',locale:'en_ZW',siteName:company.name,images:[{url:'/brand/og-image.png',width:1200,height:630}]}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body className={`${heading.variable} ${body.variable}`}><Navbar/><main id="main">{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'LocalBusiness',name:company.name,...(company.origin?{url:company.origin}:{}),address:{'@type':'PostalAddress',streetAddress:'108 Logan Park, Hertifield',addressLocality:'Harare',addressCountry:'ZW'}})}}/></body></html>}
