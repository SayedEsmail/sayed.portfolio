import type { Metadata } from "next";
import Link from "next/link";
import { work } from "@/data/work";
import DownloadLinks from "@/components/DownloadLinks";
import ContactLinks from "@/components/ContactLinks";
import Glow from "@/components/Glow";
import { wrap, bandBase, bandAlt, card, panel, eyebrow, h1Cls, h2Cls, lead } from "@/components/ui";

export const metadata: Metadata = { title: "About & Experience", description: "Sayed Esmail, Senior Frontend Engineer based in Cairo. More than ten years building Vue.js, React, Next.js, and SaaS products." };

export default function AboutPage() {
    return <>
        <header className={bandBase}>
            <Glow className="-top-48 end-[-160px]" />
            <div className={`${wrap} pt-[72px] pb-[72px] flex flex-col gap-6`}>
                <p className={`m-0 ${eyebrow}`}>Cairo, Egypt / Working since 2015</p>
                <h1 className={h1Cls}>Engineering interfaces.<br /><span className="text-brand-ink">Understanding products.</span></h1>
                <p className={`${lead} max-w-[650px] text-[17px]`}>I’m Sayed Esmail, a Senior Frontend Engineer with 10+ years in web development. Vue.js since 2018, as my main stack since 2022 (Vue 3), with commercial React, TypeScript and Redux experience and my own live products on Next.js 16. I build multi-tenant and real-time SaaS: a platform serving 120+ organizations from one codebase (Untap), live trip tracking and in-app chat for 360 schools (Schoolz), and a bilingual Arabic/English marketplace built alone (Zads). I lead small teams, review code and work comfortably across Node.js and Laravel backends. Based in Cairo (UTC+2), open to remote work and to relocating.</p>
                <DownloadLinks />
            </div>
        </header>
        <section id="experience" className={`${bandAlt} scroll-mt-24`} aria-labelledby="experience-heading">
            <div className={`${wrap} pt-[72px] pb-[72px] flex flex-col gap-8`}>
                <div className="flex flex-col gap-3 max-w-[760px]">
                    <p className={`m-0 ${eyebrow}`}>Career</p>
                    <h2 id="experience-heading" className={h2Cls}>Professional experience</h2>
                    <p className={lead}>Company roles, from web and commerce development to SaaS architecture and team leadership.</p>
                </div>
                <div className="grid grid-cols-1 min-[900px]:grid-cols-2 gap-5 items-stretch">
                    {work.filter(item => item.category === "company").map(item => <article key={item.slug} className={`${card} p-6 flex flex-col gap-3`}>
                        <p className={`m-0 ${eyebrow}`}>{item.period}</p>
                        <h3 className="m-0 text-xl font-extrabold text-ink">{item.employer}</h3>
                        <p className="m-0 text-sm text-muted">{item.role}</p>
                        <ul className="contribution-list m-0">{item.contributions.map(text => <li key={text}>{text}</li>)}</ul>
                        <Link className="text-link mt-auto self-start !text-sm" href={`/projects#${item.slug}`}>View work →</Link>
                    </article>)}
                </div>
            </div>
        </section>
        <section className={bandBase} aria-label="Independent work and background">
            <div className={`${wrap} pt-[72px] pb-[72px] grid grid-cols-1 min-[900px]:grid-cols-2 gap-5`}>
                <article className={`${panel} p-6 flex flex-col gap-3`}>
                    <p className={`m-0 ${eyebrow}`}>Alongside company work</p>
                    <h2 className="m-0 text-2xl font-extrabold text-ink">Independent projects</h2>
                    <p className="m-0 text-sm leading-[1.8] text-ink-2">I’m the founder and full-stack engineer behind Zads, a live tutoring marketplace I built alongside employment. Explore Zads, SiteSonar, and Fleet Billing, a school-bus subscription app, alongside Yanfaa, Wellpal, FundSeer, Kadouscope, and Movex in my freelance portfolio.</p>
                    <Link className="text-link mt-auto self-start !text-sm" href="/projects#freelance">Explore freelance work →</Link>
                </article>
                <article className={`${panel} p-6 flex flex-col gap-3`}>
                    <p className={`m-0 ${eyebrow}`}>Background</p>
                    <h2 className="m-0 text-2xl font-extrabold text-ink">Education & languages</h2>
                    <p className="m-0 text-sm leading-[1.8] text-ink-2">Bachelor of Arts, Philosophy<br />Damanhour University · 2009–2013</p>
                    <p className="m-0 text-sm leading-[1.8] text-ink-2">Arabic — Native<br />English — Full professional proficiency</p>
                </article>
            </div>
        </section>
        <section className={bandAlt} aria-labelledby="contact-heading">
            <div className={`${wrap} pt-[72px] pb-[72px] flex flex-col gap-3`}>
                <h2 id="contact-heading" className={h2Cls}>Let’s work together.</h2>
                <p className={lead}>Senior or lead frontend roles, product frontends that need an owner, and Arabic and English interfaces done right.</p>
                <a className="self-start font-bold text-brand-ink" href="mailto:5atab.work@gmail.com">5atab.work@gmail.com ↗</a>
                <ContactLinks className="mt-4" />
            </div>
        </section>
    </>;
}
