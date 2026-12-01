"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Check, Copy, Github, Linkedin, Mail,
  MapPin, Sparkles, Code2, Layers3, BrainCircuit, Users, BriefcaseBusiness,
  ExternalLink, FileText
} from "lucide-react";
import { portfolioData } from "../data/portfolio";

const sectionClass = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const cardClass = "rounded-2xl border border-white/[0.09] bg-white/[0.025]";

export default function Home() {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${portfolioData.personal.email}`;
    }
  };

  const focusAreas = [
    { icon: Layers3, title: "Mobile platforms & SDKs", text: "Cross-platform SDK architecture, native integrations, observability, session replay, and reliable event pipelines." },
    { icon: Users, title: "Technical leadership", text: "Setting technical direction, building teams, mentoring engineers, and delivering with enterprise stakeholders." },
    { icon: BrainCircuit, title: "Applied AI products", text: "Turning real user problems into useful AI workflows, full-stack products, and production integrations." },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#090b0d] text-[#f4f5f2]">
      <div className="pointer-events-none fixed inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none fixed -top-48 right-[-10rem] h-[34rem] w-[34rem] rounded-full bg-emerald-400/[0.08] blur-[120px]" />
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#090b0d]/85 backdrop-blur-xl">
        <nav className={sectionClass + " flex h-[68px] items-center justify-between"}>
          <a href="#top" className="font-mono text-sm font-semibold tracking-tight text-white">zeeshan<span className="text-emerald-300">.</span></a>
          <div className="hidden items-center gap-7 text-[13px] text-neutral-400 md:flex">
            <a className="transition hover:text-white" href="#work">Work</a>
            <a className="transition hover:text-white" href="#experience">Experience</a>
            <a className="transition hover:text-white" href="#expertise">Expertise</a>
            <a className="transition hover:text-white" href="#about">About</a>
          </div>
          <a href={`mailto:${portfolioData.personal.email}?subject=Engineering%20opportunity`} className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-4 py-2 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-300/15">
            Get in touch <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <section id="top" className={sectionClass + " relative pb-20 pt-20 sm:pb-28 sm:pt-28"}>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="max-w-4xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-3 py-1.5 font-mono text-[11px] tracking-wide text-emerald-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            OPEN TO STAFF / LEAD / APPLIED AI ROLES
          </div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-neutral-500">Engineering leader · Platform builder · Product-minded</p>
          <h1 className="max-w-4xl text-[2.7rem] font-semibold leading-[1.08] tracking-[-0.055em] text-white sm:text-6xl lg:text-[4.6rem]">
            {portfolioData.personal.name}
            <span className="mt-2 block text-neutral-400">Building systems that scale.</span>
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-neutral-300 sm:text-lg">
            {portfolioData.personal.bio}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={portfolioData.personal.links.resume} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e9f4eb] px-5 py-3 text-sm font-semibold text-[#101713] transition hover:bg-white">
              <FileText size={16} /> View resume <ArrowUpRight size={15} />
            </a>
            <a href={portfolioData.personal.links.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-neutral-200 transition hover:border-white/30 hover:bg-white/[0.04]">
              <Linkedin size={16} /> LinkedIn
            </a>
            <button onClick={copyEmail} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-neutral-200 transition hover:border-white/30 hover:bg-white/[0.04]">
              {copied ? <Check size={16} className="text-emerald-300" /> : <Copy size={15} />}
              {copied ? "Email copied" : "Copy email"}
            </button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-500">
            <span className="inline-flex items-center gap-1.5"><MapPin size={13} /> {portfolioData.personal.location}</span>
            <a className="inline-flex items-center gap-1.5 transition hover:text-white" href={portfolioData.personal.links.github} target="_blank" rel="noreferrer"><Github size={13} /> GitHub <ArrowUpRight size={11} /></a>
            <a className="inline-flex items-center gap-1.5 transition hover:text-white" href={`mailto:${portfolioData.personal.email}`}><Mail size={13} /> {portfolioData.personal.email}</a>
          </div>
        </motion.div>
        <div className="mt-16 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-7 md:grid-cols-4">
          {portfolioData.metrics.map((metric, index) => (
            <motion.div key={metric.label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.07 }} className="py-2">
              <div className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{metric.value}</div>
              <div className="mt-2 text-sm font-medium text-neutral-200">{metric.label}</div>
              <p className="mt-1 max-w-[15rem] text-xs leading-5 text-neutral-500">{metric.description}</p>
            </motion.div>
          ))}
        </div>
        <a href="#work" className="mt-10 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-500 transition hover:text-emerald-200">Explore selected work <ArrowDown size={14} /></a>
      </section>

      <section className={sectionClass + " border-t border-white/[0.07] py-16 sm:py-20"}>
        <div className="mb-9 max-w-2xl">
          <p className="section-kicker">HOW I CONTRIBUTE</p>
          <h2 className="section-title">Technical depth with a product mindset.</h2>
          <p className="mt-4 text-sm leading-7 text-neutral-400">I work across architecture, implementation, people, and product outcomes. I enjoy solving hard platform problems and helping teams ship dependable software.</p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {focusAreas.map(({ icon: Icon, title, text }) => (
            <div key={title} className={cardClass + " p-6 transition hover:border-emerald-200/20 hover:bg-white/[0.04]"}>
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-200/15 bg-emerald-200/[0.07] text-emerald-200"><Icon size={19} /></div>
              <h3 className="text-base font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-neutral-400">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="work" className={sectionClass + " border-t border-white/[0.07] py-16 sm:py-20"}>
        <div className="mb-9 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div><p className="section-kicker">SELECTED WORK</p><h2 className="section-title">Products and platforms I’ve built.</h2></div>
          <span className="font-mono text-[11px] text-neutral-600">01 — 03 / CASE STUDIES</span>
        </div>
        <div className="space-y-4">
          {portfolioData.projects.map((project, index) => (
            <article key={project.title} className={cardClass + " group grid gap-6 p-5 sm:p-7 md:grid-cols-[1fr_1.15fr] md:gap-10"}>
              <div>
                <div className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-200/80"><span>0{index + 1}</span><span className="h-px w-7 bg-emerald-200/30" />{project.category}</div>
                <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{project.title}</h3>
                <p className="mt-2 text-sm text-neutral-400">{project.subtitle}</p>
                <p className="mt-5 text-sm leading-7 text-neutral-300">{project.description}</p>
                {project.href && <a href={project.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-emerald-200 transition hover:text-white">Explore project <ExternalLink size={13} /></a>}
              </div>
              <div className="flex flex-col justify-between gap-6 border-t border-white/[0.07] pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <ul className="space-y-3">
                  {project.highlights.map(item => <li key={item} className="flex gap-3 text-sm leading-6 text-neutral-300"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />{item}</li>)}
                </ul>
                <div className="flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[10px] text-neutral-400">{tag}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className={sectionClass + " border-t border-white/[0.07] py-16 sm:py-20"}>
        <div className="mb-10"><p className="section-kicker">CAREER</p><h2 className="section-title">Experience & leadership.</h2></div>
        <div className="space-y-0">
          {portfolioData.experience.map((job, index) => (
            <article key={job.company} className="grid gap-3 border-t border-white/[0.08] py-7 md:grid-cols-[190px_1fr] md:gap-10">
              <div className="font-mono text-xs leading-6 text-neutral-500"><div>{job.period}</div><div>{job.location}</div></div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-lg font-semibold text-white">{job.company}</h3><span className="text-xs text-neutral-600">0{index + 1}</span></div>
                <p className="mt-1 text-sm font-medium text-emerald-200/90">{job.role}</p>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-400">{job.description}</p>
                <ul className="mt-4 space-y-2">{job.achievements.map(item => <li key={item} className="flex gap-3 text-sm leading-6 text-neutral-300"><span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-neutral-500" />{item}</li>)}</ul>
                <div className="mt-4 flex flex-wrap gap-2">{job.tags.map(tag => <span key={tag} className="text-[10px] text-neutral-500">{tag}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="expertise" className={sectionClass + " border-t border-white/[0.07] py-16 sm:py-20"}>
        <div className="mb-9"><p className="section-kicker">CAPABILITIES</p><h2 className="section-title">Where I bring depth.</h2></div>
        <div className="grid gap-3 sm:grid-cols-2">
          {portfolioData.skills.map((group, index) => (
            <div key={group.category} className={cardClass + " p-5 sm:p-6"}>
              <div className="mb-4 flex items-center gap-3"><span className="font-mono text-[10px] text-emerald-200/70">0{index + 1}</span><h3 className="text-sm font-semibold text-white">{group.category}</h3></div>
              <div className="flex flex-wrap gap-2">{group.items.map(item => <span key={item} className="rounded-md bg-white/[0.045] px-2.5 py-1.5 text-xs text-neutral-300">{item}</span>)}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className={sectionClass + " border-t border-white/[0.07] py-16 sm:py-20"}>
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div><p className="section-kicker">ABOUT</p><h2 className="section-title">An engineer who likes owning the whole problem.</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-neutral-400">My career has moved between early-stage product building and enterprise-scale engineering. I started by building mobile applications, became a founding engineer creating SDK infrastructure from scratch, then led mobile SDK delivery and teams. Today, I’m applying that same systems mindset to AI-enabled products grounded in real practitioner needs.</p><p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-400">I’m most effective in roles where I can set direction, stay close to the code, work across teams, and turn ambiguous problems into robust systems that customers rely on.</p></div>
          <div className={cardClass + " p-6"}><div className="mb-5 flex items-center gap-2 text-sm font-semibold text-white"><BriefcaseBusiness size={16} className="text-emerald-200" /> Education</div>{portfolioData.education.map(item => <div key={item.degree} className="border-t border-white/[0.08] py-4 first:border-0 first:pt-0"><p className="text-sm font-medium text-neutral-200">{item.degree}</p><p className="mt-1 text-xs text-neutral-500">{item.institution} · {item.year}</p></div>)}</div>
        </div>
      </section>

      <footer className={sectionClass + " border-t border-white/[0.08] py-12"}>
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div><p className="section-kicker">NEXT</p><h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Let’s build something meaningful.</h2><p className="mt-3 text-sm text-neutral-400">Staff / Lead Engineering · Mobile Platforms · Applied AI</p><a href={`mailto:${portfolioData.personal.email}?subject=Let's%20talk`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e9f4eb] px-5 py-3 text-sm font-semibold text-[#101713] transition hover:bg-white">Start a conversation <ArrowUpRight size={15} /></a></div>
          <div className="flex gap-4 text-neutral-500"><a aria-label="GitHub" href={portfolioData.personal.links.github} target="_blank" rel="noreferrer" className="transition hover:text-white"><Github size={19} /></a><a aria-label="LinkedIn" href={portfolioData.personal.links.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-white"><Linkedin size={19} /></a><a aria-label="Email" href={`mailto:${portfolioData.personal.email}`} className="transition hover:text-white"><Mail size={19} /></a></div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/[0.07] pt-5 font-mono text-[10px] text-neutral-600 sm:flex-row"><span>© {new Date().getFullYear()} Zeeshan Ali Sayyed</span><span>Designed with clarity. Built with intent.</span></div>
      </footer>
    </main>
  );
}
