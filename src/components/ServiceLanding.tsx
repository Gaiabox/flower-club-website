import Link from "next/link";
import CaseStudyLinks from "@/components/CaseStudyLinks";
import Accordion from "@/components/design/Accordion";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { SITE } from "@/lib/seo";
type Props = { title:string; headline:string; intro:string; items:string[][]; proof:string; href:string; faqs:string[][]; inquiry:string; path:string; caseStudies?:string[] };
export default function ServiceLanding(p:Props) {
  return <div className="bg-cream text-navy pt-36 pb-24">
    <BreadcrumbSchema items={[{name:"Home",url:SITE.url},{name:"Services",url:SITE.url+"/services"},{name:p.title,url:SITE.url+p.path}]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Service",name:p.title,description:p.intro,url:SITE.url+p.path,provider:{"@id":SITE.url+"/#organization"},areaServed:[{"@type":"City",name:"Charlotte"},{"@type":"Country",name:"United States"}]}).replace(/</g,"\\u003c")}} />
    <div className="section-padding max-w-6xl mx-auto">
      <p className="label mb-5">{p.title}</p><h1 className="text-display-lg font-bold max-w-4xl mb-7">{p.headline}</h1>
      <p className="text-xl text-navy/85 leading-relaxed max-w-3xl mb-8">{p.intro}</p>
      <Link href={`/contact?type=${p.inquiry}`} className="btn-primary">Discuss your project</Link>
      <section className="my-14 md:my-20"><ul className="border-b border-navy/20" data-rows>{p.items.map(([title,body])=><li key={title} className="ds-row border-navy/20"><h2 className="ds-row-title">{title}</h2><p className="ds-row-body text-navy/85">{body}</p></li>)}</ul></section>
      <section className="bg-navy text-cream p-8 md:p-14 mb-16"><h2 className="text-display-md font-bold mb-5" data-rise>See what we build.</h2><p className="text-lg text-cream/90 mb-6">Explore the work and the role we played before deciding whether we are the right partner for your project.</p><Link href={p.href} className="underline underline-offset-4 text-lg">{p.proof} →</Link>{p.caseStudies&&<CaseStudyLinks slugs={p.caseStudies} dark className="mt-8" />}</section>
      <section><h2 className="text-display-md font-bold mb-8" data-rise>Before we begin.</h2><Accordion idPrefix="service-faq" size="md" defaultOpen={null} items={p.faqs.map(([q,a])=>[q,a] as [string,string])} /></section>
      <nav aria-label="Related services" className="flex flex-wrap gap-6 border-t border-navy/20 pt-8 mt-8">{[["/services/web-design","Web design"],["/services/brand-identity","Brand identity"],["/services/ai-video-creative","AI video & creative direction"],["/services/business-systems","Business systems"],["/services/charlotte/business-automation","AI automation in Charlotte"]].filter(([url])=>url!==p.path).map(([url,label])=><Link key={url} href={url} className="underline underline-offset-4">{label}</Link>)}</nav>
    </div></div>;
}
