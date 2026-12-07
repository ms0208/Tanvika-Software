"use client";

import { useState } from "react";
import CurrentYear from "../../components/current-year";
import {
    ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronUp, Palette,
    Component, Layers, Workflow, Box, Code2, ShieldCheck, Accessibility,
    Sparkles, MonitorSmartphone, Braces, Eye, Send, CircleCheck,
    FileCode2, PenTool, Grid2X2, ScanLine, WandSparkles
} from "lucide-react";

const capabilities = [
    {
        icon: Palette,
        tag: "Brand identity",
        title: "Visual Identity Systems",
        text: "Signature logo marks, bespoke typographic pairings, calibrated color systems and cohesive brand applications engineered for lasting brand equity.",
        bullets: ["Visual identity frameworks", "Typography and color systems", "Brand application guidelines"],
    },
    {
        icon: Grid2X2,
        tag: "Design systems & UI kits",
        title: "Scalable UI Systems",
        text: "Figma-variable architecture, Auto Layout 5.0 component libraries and synchronized multi-brand themes mapped directly to reusable code.",
        bullets: ["Production-ready Figma libraries", "WCAG AA accessible components", "Design tokens and theme architecture"],
    },
    {
        icon: Component,
        tag: "Interactive experiences",
        title: "High-Fidelity Prototypes",
        text: "Rich, transfer-micro-interactions crafted for accessible alignment, rapid iteration, usability tests and frontend execution.",
        bullets: ["Fluid micro-interaction states", "Usability testing frameworks", "Interactive prototype handoff"],
    },
    {
        icon: Box,
        tag: "Precision & assets",
        title: "Precision Iconography & 3D",
        text: "Custom 24px and 16px scalable SVG icon suites, isometric technical diagrams and optimized 3D assets ready for web deployment.",
        bullets: ["Custom SVG icon systems", "Optimized vector illustrations", "WebGL and 3D-ready assets"],
    },
];

const sprints = [
    {
        no: "01", time: "Week 1 · Discovery", title: "Brand Strategy & Visual Direction",
        text: "Market differentiation audit, stakeholder alignment workshops, and an art-directed moodboard establishing tone, color and editorial weight.",
        output: "Approved visual theme & brand foundations",
    },
    {
        no: "02", time: "Week 2 · Identity", title: "Identity Design & Typography",
        text: "Vector logo/mark geometry, variable typeface scales, typographic hierarchy decisions, and verified accessibility contrast tests.",
        output: "Brand standards guide & master vector assets",
    },
    {
        no: "03", time: "Week 3 · Components", title: "Design Tokens & Component Kits",
        text: "Complete atomic component library in Figma including light and dark variants, interaction states, and responsive constraints.",
        output: "Figma UI library (120+ components)",
    },
    {
        no: "04", time: "Week 4 · Delivery", title: "Code Parity & Storybook Handoff",
        text: "Design token compilation to Tailwind CSS, Storybook integration, component-level accessibility documentation, and developer pairing sessions.",
        output: "Interactive Storybook & React/Tailwind package",
    },
];

const questions = [
    {
        q: "How do your Figma tokens map directly to our Tailwind config?",
        a: "We define a consistent token architecture for color, typography, spacing, radius, shadows and breakpoints. Tokens can be exported in a structured format and mapped to Tailwind theme variables, keeping design and implementation aligned.",
    },
    {
        q: "How do you ensure accessibility compliance (WCAG 2.2 AA)?",
        a: "Accessibility is considered throughout the design process. We review contrast, focus visibility, keyboard interaction, semantic patterns, readable typography and component states, then validate implementation with appropriate testing tools.",
    },
    {
        q: "Can we retain our existing logo marks and re-engineer only the UI?",
        a: "Yes. We can preserve approved brand assets and focus the engagement on design-system foundations, responsive layouts, reusable components, interaction patterns and developer handoff.",
    },
];

function Eyebrow({ children, dark = false }) {
    return (
        <div className={`mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[.16em] ${dark ? "border border-cyan-300/20 bg-cyan-300/10 text-cyan-200" : "bg-blue-100 text-blue-700"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-cyan-300" : "bg-blue-600"}`} />
            {children}
        </div>
    );
}

function Field({ label, children }) {
    return <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">{label}<span className="mt-2 block">{children}</span></label>;
}

const inputClass = "w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

export default function BrandIdentityDesignPage() {
    const [openFaq, setOpenFaq] = useState(0);
    const [form, setForm] = useState({
        name: "", email: "", company: "", project: "Full Tokenized Design System",
        stack: "", brief: "",
    });
    const [sent, setSent] = useState(false);

    function update(e) {
        setForm((old) => ({ ...old, [e.target.name]: e.target.value }));
    }

    function submit(e) {
        e.preventDefault();
        setSent(true);
    }

    return (
        <main className="w-full overflow-hidden bg-[#f8faff] text-slate-900">
            {/* BRIGHT HERO */}
            <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-[#F7FAFF] to-[#EAF3FF]">
                <div className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
                <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-cyan-100/70 blur-3xl" />
                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1fr_1fr] lg:px-10">
                    <div>
                        <Eyebrow>Brand identity & UI / UX systems</Eyebrow>
                        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.07] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.65rem]">
                            Bespoke Brand Identity & Tokenized Design Systems
                        </h1>
                        <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-base">
                            We create distinctive brand identities and rigorous, accessible UI
                            component systems that bridge the gap between Figma creativity
                            and production code.
                        </p>
                        <div className="mt-7 grid max-w-xl grid-cols-3 gap-3 border-y border-blue-100 py-5">
                            {[["ACCESSIBILITY", "120+ WCAG AAA", "Modular Components"], ["DESIGN TOKENS", "100% Tokenized", "UI Basis & Variables"], ["CODE PARITY", "Zero Friction", "Developer Handoff"]].map(([label, value, sub]) => (
                                <div key={label}><p className="text-xs font-bold uppercase tracking-wider text-blue-600">{label}</p><p className="mt-2 text-base font-extrabold text-slate-900 sm:text-base">{value}</p><p className="mt-1 text-xs text-slate-500">{sub}</p></div>
                            ))}
                        </div>
                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                            <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700">Initiate System Audit <ArrowRight size={15} /></a>
                            <a href="#capabilities" className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white/80 px-6 py-3.5 text-xs font-bold text-slate-700 transition hover:border-blue-400 hover:text-blue-700"><PenTool size={15} /> Inspect Token Engine</a>
                        </div>
                    </div>

                    {/* DESIGN STUDIO / TOKEN PREVIEW */}
                    <div className="relative mx-auto w-full max-w-xl">
                        <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-200/60 to-cyan-100/60 blur-2xl" />
                        <div className="relative overflow-hidden rounded-2xl border border-white bg-white p-3 shadow-[0_30px_90px_-35px_rgba(37,99,235,.38)]">
                            <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-3 pt-1">
                                <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /></div>
                                <span className="text-xs font-semibold text-slate-400">Live Studio Session / Design Tokens v2.4</span>
                                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                            </div>
                            <div className="relative flex min-h-48 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 p-5 sm:min-h-56">
                                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(37,99,235,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,.15) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
                                <div className="relative w-full max-w-sm rounded-xl border border-white bg-white/90 p-5 shadow-xl backdrop-blur">
                                    <div className="flex items-center justify-between"><span className="text-xs font-bold uppercase tracking-widest text-blue-700">Creative workspace</span><Sparkles size={15} className="text-blue-600" /></div>
                                    <div className="mt-5 grid grid-cols-[1fr_0.8fr] gap-3">
                                        <div className="space-y-2"><div className="h-3 w-4/5 rounded bg-slate-800" /><div className="h-2 w-full rounded bg-slate-200" /><div className="h-2 w-3/4 rounded bg-slate-200" /><div className="mt-4 flex gap-1.5">{["#2563EB", "#111827", "#22D3EE"].map((c) => <span key={c} style={{ backgroundColor: c }} className="h-7 flex-1 rounded-md" />)}</div></div>
                                        <div className="rounded-lg bg-slate-100 p-3"><div className="flex h-full items-center justify-center rounded-md bg-gradient-to-br from-blue-600 to-cyan-400"><PenTool size={27} className="text-white" /></div></div>
                                    </div>
                                    <div className="mt-4 flex items-center justify-between"><span className="text-xs font-bold text-slate-500">DESIGN SYSTEM / 04</span><span className="rounded-full bg-blue-600 px-3 py-1.5 text-xs font-bold text-white">Tokenized</span></div>
                                </div>
                                <div className="absolute bottom-3 right-3 rounded-lg border border-white bg-white/95 px-3 py-2 shadow-lg"><p className="flex items-center gap-1.5 text-xs font-bold text-slate-800"><ShieldCheck size={12} className="text-blue-600" /> Design-to-Code Parity</p><p className="mt-1 text-xs text-slate-500">Consistent experiences from Figma variables to UI components</p></div>
                            </div>
                            <div className="mt-3 rounded-lg bg-[#0B172B] p-4 font-mono text-xs leading-5 text-cyan-200">
                                <div className="mb-2 flex items-center justify-between text-slate-400"><span>tokens.config.json</span><span>SYNCED</span></div>
                                <p><span className="text-blue-300">"color-primary"</span>: <span className="text-emerald-300">"#2563EB"</span>,</p>
                                <p><span className="text-blue-300">"radius-card"</span>: <span className="text-emerald-300">"12px"</span>,</p>
                                <p><span className="text-blue-300">"spacing-unit"</span>: <span className="text-emerald-300">"4px"</span>,</p>
                                <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2"><span className="text-slate-400">Figma → Tailwind → React</span><span className="text-cyan-300">● Live sync</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CAPABILITIES */}
            <section id="capabilities" className="bg-[#EFF7FF] py-20 md:py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="mb-11 grid gap-5 md:grid-cols-[1fr_.7fr] md:items-end">
                        <div><Eyebrow>Full-spectrum design capabilities</Eyebrow><h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Engineering-Grade Creative Capabilities</h2></div>
                        <p className="max-w-lg text-base leading-7 text-slate-600 md:justify-self-end">Every asset is engineered for durability, global accessibility, and seamless integration into mission-critical development stacks.</p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {capabilities.map((item, index) => {
                            const Icon = item.icon;
                            return <article key={item.title} className="rounded-xl border border-white bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><Icon size={19} /></div>
                                <p className="text-xs font-bold uppercase tracking-[.13em] text-blue-600">{item.tag}</p>
                                <h3 className="mt-2 text-base font-extrabold leading-snug text-slate-900">{item.title}</h3>
                                <p className="mt-3 text-xs leading-6 text-slate-500">{item.text}</p>
                                <div className="mt-5 border-t border-slate-100 pt-4"><p className="mb-3 text-xs font-extrabold uppercase tracking-widest text-slate-400">Key deliverables</p><ul className="space-y-2">{item.bullets.map((b) => <li key={b} className="flex gap-2 text-xs leading-4 text-slate-600"><Check size={12} className="mt-0.5 shrink-0 text-blue-600" />{b}</li>)}</ul></div>
                            </article>;
                        })}
                    </div>
                </div>
            </section>

            {/* DARK TOKEN ARCHITECTURE */}
            <section className="dark-dynamic relative overflow-hidden bg-[#081323] py-20 text-white md:py-24">
                <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-blue-600/20 blur-[100px]" />
                <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <Eyebrow dark>Case study / Starlight design system</Eyebrow>
                    <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end"><h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">Starlight Media Enterprise Token Architecture</h2><span className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-cyan-200">Client: Starlight Media <span className="mx-2 text-slate-600">·</span> Enterprise UI</span></div>
                    <div className="grid gap-5 lg:grid-cols-[.85fr_1.15fr]">
                        <div className="rounded-2xl border border-white/10 bg-[#111F34] p-5 sm:p-7">
                            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-400"><span>Live design token architecture</span><span className="text-emerald-300">● Synced</span></div>
                            <div className="mt-6 rounded-xl border border-white/10 bg-[#0A1729] p-4">
                                <p className="text-xs font-bold text-cyan-300">CORE DESIGN TOKENS</p>
                                <div className="mt-4 grid grid-cols-4 gap-2">{[["Brand 600", "#2563EB"], ["Surface 100", "#E2E8F0"], ["Cyan 400", "#22D3EE"], ["Deep Navy", "#172554"]].map(([name, color]) => <div key={name}><div style={{ backgroundColor: color }} className="h-12 rounded-md border border-white/10" /><p className="mt-2 text-xs text-slate-400">{name}</p></div>)}</div>
                            </div>
                            <div className="mt-4 rounded-xl border border-white/10 bg-[#0A1729] p-4"><p className="text-xs font-bold text-cyan-300">THEME VARIANTS</p><div className="mt-3 flex flex-wrap gap-2">{["Shared / Light", "Modern / Dark", "Full Contrast"].map((t, i) => <span key={t} className={`rounded-md px-3 py-2 text-xs font-semibold ${i === 1 ? "bg-blue-600 text-white" : "bg-white/5 text-slate-300"}`}>{t}</span>)}</div></div>
                            <div className="mt-4 rounded-lg bg-[#07101F] p-3 font-mono text-xs leading-5 text-cyan-200"><p className="text-slate-500">// Variable mapping</p><p>--brand-primary: var(--blue-600);</p><p>--surface-card: var(--neutral-0);</p><p>--radius-control: 0.5rem;</p></div>
                            <p className="mt-5 text-xs leading-5 text-slate-500">Reusable tokens provide a consistent visual language across products and platforms.</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-[#111F34] p-5 sm:p-7">
                            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-slate-400"><span>Design system / component dashboard</span><span className="text-cyan-300">Figma ↔ Code</span></div>
                            <div className="mt-6 rounded-xl border border-white/10 bg-[#0A1729] p-4 sm:p-5">
                                <div className="flex items-center gap-3"><div className="rounded-lg bg-blue-600 p-2.5"><Layers size={18} /></div><div><p className="text-base font-bold">Starlight Component Engine</p><p className="mt-1 text-xs text-slate-400">Atomic UI library · Theme variables</p></div><span className="ml-auto rounded-full bg-emerald-400/10 px-2 py-1 text-xs font-bold text-emerald-300">LIVE TELEMETRY</span></div>
                                <div className="mt-7"><div className="flex items-center justify-between text-xs text-slate-400"><span>Component coverage</span><span className="font-bold text-cyan-300">92.1% sync</span></div><div className="mt-3 flex h-16 items-end gap-1.5">{[24, 34, 42, 49, 61, 76, 88, 100].map((v, i) => <div key={i} style={{ height: `${v}%` }} className={`flex-1 rounded-t-sm ${i > 5 ? "bg-cyan-400" : "bg-blue-600"}`} />)}</div></div>
                                <div className="mt-6 flex flex-wrap gap-2"><button type="button" className="rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-bold text-white">Deploy Token Node</button><button type="button" className="rounded-lg border border-white/15 px-4 py-2.5 text-xs font-bold text-slate-300">Figma Inspect</button></div>
                            </div>
                            <div className="mt-4 rounded-lg bg-[#07101F] p-3 font-mono text-xs leading-5 text-cyan-200">
                                <p className="text-slate-500">
                                // Generated component contract
                                </p>
                                <p>{"export const Button = ({ variant, size }) => ("}</p>
                                <p className="pl-3">
                                    {"<button className={tokens[variant]} />"}
                                </p>
                                <p>);</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOUR SPRINTS */}
            <section className="bg-[#F7F9FF] py-20 md:py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <Eyebrow>Four-week sprint sequence</Eyebrow>
                    <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Four Disciplined Sprints to Production Parity</h2>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">We replace subjective design churn with milestone-driven sprints, continuous developer validation, and automated accessibility CI checks.</p>
                    <div className="mt-11 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {sprints.map((sprint, i) => <article key={sprint.no} className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
                            <div className="flex items-center justify-between"><span className="rounded-md bg-blue-50 px-2.5 py-1.5 font-mono text-xs font-extrabold text-blue-700">Sprint {sprint.no}</span><span className="text-xs font-semibold text-slate-400">{sprint.time}</span></div>
                            <h3 className="mt-5 text-base font-extrabold leading-snug text-slate-950">{sprint.title}</h3>
                            <p className="mt-3 text-xs leading-6 text-slate-500">{sprint.text}</p>
                            <div className="mt-5 border-t border-slate-100 pt-4"><p className="text-xs font-extrabold uppercase tracking-widest text-blue-600">Key deliverable</p><p className="mt-2 text-xs font-semibold leading-5 text-slate-700">{sprint.output}</p></div>
                        </article>)}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="bg-[#EEF7FF] py-20 md:py-24">
                <div className="mx-auto max-w-4xl px-5 sm:px-8">
                    <div className="mb-10 text-center"><Eyebrow>Specification clarity</Eyebrow><h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">System Specifications & Collaboration Details</h2></div>
                    <div className="space-y-3">
                        {questions.map((item, i) => <div key={item.q} className="overflow-hidden rounded-xl border border-blue-100 bg-white">
                            <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} className="flex w-full items-center gap-4 px-5 py-5 text-left text-xs font-bold text-slate-800 transition hover:text-blue-700 sm:px-6">
                                <span className="font-mono text-xs text-blue-600">0{i + 1} //</span><span className="flex-1">{item.q}</span>{openFaq === i ? <ChevronUp size={16} className="text-blue-600" /> : <ChevronDown size={16} className="text-slate-400" />}
                            </button>
                            {openFaq === i && <div className="border-t border-blue-50 px-5 pb-5 pt-4 text-xs leading-6 text-slate-600 sm:px-6">{item.a}</div>}
                        </div>)}
                    </div>
                </div>
            </section>

            {/* DARK PROJECT FORM */}
            <section id="contact" className="dark-dynamic bg-[#081323] py-20 text-white md:py-24">
                <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-10">
                    <div>
                        <Eyebrow dark>Design engineering engagement</Eyebrow>
                        <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Start Your Brand & UI Design Project</h2>
                        <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">Schedule an architectural consultation with our Principal Design Engineers. We will review your current design debt, evaluate component duplication, and deliver an execution roadmap.</p>
                        <ul className="mt-8 space-y-4">{["Direct pairing with Principal UX Directors (no junior agency bias)", "Fixed-bid sprint deliverables with deterministic milestone dates", "100% intellectual property ownership of all Figma files & code repositories"].map((x) => <li key={x} className="flex gap-3 text-xs leading-5 text-slate-300"><Check size={15} className="mt-0.5 shrink-0 text-cyan-300" />{x}</li>)}</ul>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-[#142238] p-6 shadow-2xl sm:p-8">
                        {sent ? <div className="flex min-h-96 flex-col items-center justify-center text-center"><div className="rounded-full bg-emerald-400/10 p-4 text-emerald-300"><CircleCheck size={30} /></div><h3 className="mt-5 text-2xl font-extrabold">Brief received!</h3><p className="mt-3 max-w-sm text-base leading-6 text-slate-300">This is a frontend demo confirmation. Connect the form to your backend to store and process project briefs.</p><button type="button" onClick={() => setSent(false)} className="mt-6 rounded-full bg-blue-600 px-5 py-3 text-xs font-bold text-white">Submit another brief</button></div> : <>
                            <div className="mb-6"><p className="text-xs font-bold uppercase tracking-[.16em] text-cyan-300">Project intake</p><h3 className="mt-2 text-xl font-extrabold">Direct Design Engineering Brief</h3><p className="mt-2 text-xs leading-5 text-slate-400">Complete the project brief to configure your initial consultation.</p></div>
                            <form onSubmit={submit} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <Field label="Full name *"><input required name="name" value={form.name} onChange={update} placeholder="e.g. Sarah Johnson" className={inputClass} /></Field>
                                    <Field label="Corporate email *"><input required type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com" className={inputClass} /></Field>
                                </div>
                                <Field label="Organization / project name"><input name="company" value={form.company} onChange={update} placeholder="Company or product name" className={inputClass} /></Field>
                                <Field label="Engagement type"><select name="project" value={form.project} onChange={update} className={inputClass}><option>Full Tokenized Design System</option><option>Brand Identity & Guidelines</option><option>UI/UX Design & Prototyping</option><option>Component Library & Design Tokens</option><option>Accessibility Audit</option></select></Field>
                                <Field label="Current technology stack"><input name="stack" value={form.stack} onChange={update} placeholder="e.g. Next.js, React, Tailwind CSS, Figma" className={inputClass} /></Field>
                                <Field label="Brief project requirements *"><textarea required rows={4} name="brief" value={form.brief} onChange={update} placeholder="Mention current design debt, scope, components, accessibility requirements..." className={`${inputClass} resize-y`} /></Field>
                                <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-xs font-extrabold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500">Submit Brief & Schedule Architecture Review <ArrowRight size={15} /></button>
                                <p className="text-center text-xs text-slate-500">Your project information is used to respond to your enquiry.</p>
                            </form>
                        </>}
                    </div>
                </div>
            </section>

            {/* NEWSLETTER + FOOTER */}
            <footer className="dark-dynamic bg-[#07101E] text-white">
                <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
                    <div className="mb-12 flex flex-col gap-6 rounded-2xl border border-white/10 bg-[#142238] p-6 md:flex-row md:items-center md:justify-between md:p-8">
                        <div><Eyebrow dark>Architecture newsletter</Eyebrow><h2 className="text-xl font-extrabold">Stay Ahead of Edge Systems & AI Architectures</h2><p className="mt-2 max-w-xl text-xs leading-5 text-slate-400">Engineering insights on design systems, frontend infrastructure, high-performance UI pipelines and digital growth mechanics.</p></div>
                        <form onSubmit={(e) => e.preventDefault()} className="flex w-full max-w-sm gap-2"><input type="email" required placeholder="engineering-lead@company.com" className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#0B1729] px-3 py-3 text-xs text-white outline-none placeholder:text-slate-500 focus:border-blue-500" /><button className="shrink-0 rounded-lg bg-blue-600 px-4 py-3 text-xs font-bold text-white hover:bg-blue-500">Subscribe <ArrowRight size={12} className="ml-1 inline" /></button></form>
                    </div>
                    <div className="grid gap-8 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
                        <div><h3 className="text-xs font-extrabold uppercase tracking-[.15em] text-cyan-300">01 // Core disciplines</h3><ul className="mt-4 space-y-2.5 text-xs text-slate-400"><li>Visual Identity Systems</li><li>Digital Marketing & SEO</li><li>Graphic Design & UI Systems</li><li>AI & Web Development</li><li>WordPress Development</li></ul></div>
                        <div><h3 className="text-xs font-extrabold uppercase tracking-[.15em] text-cyan-300">02 // Engineering & delivery</h3><ul className="mt-4 space-y-2.5 text-xs text-slate-400"><li>Selected Case Studies</li><li>Methodology & Cadence</li><li>Client Design Systems</li><li>Security & Accessibility</li></ul></div>
                        <div><h3 className="text-xs font-extrabold uppercase tracking-[.15em] text-cyan-300">03 // Global presence</h3><ul className="mt-4 space-y-2.5 text-xs text-slate-400"><li>India: Engineering Hub</li><li>United States: Remote Delivery</li><li>United Kingdom: Digital Services</li><li>Enterprise-ready collaboration</li></ul></div>
                        <div><h3 className="text-xs font-extrabold uppercase tracking-[.15em] text-cyan-300">04 // Institutional rigor</h3><ul className="mt-4 space-y-2.5 text-xs text-slate-400"><li className="flex items-center gap-2"><ShieldCheck size={13} /> ISO 27001-ready practices</li><li className="flex items-center gap-2"><ShieldCheck size={13} /> WCAG 2.2 accessibility</li><li className="flex items-center gap-2"><ShieldCheck size={13} /> GDPR-aware data handling</li></ul><a href="#contact" className="mt-4 inline-flex rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500">Accepting design projects <ArrowUpRight size={12} className="ml-1" /></a></div>
                    </div>
                    <div className="flex flex-col gap-3 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© <CurrentYear /> Tanvika Software Inc. All rights reserved.</p><div className="flex flex-wrap gap-4"><a href="#" className="hover:text-white">Privacy Policy</a><a href="#" className="hover:text-white">Terms of Service</a><a href="#" className="hover:text-white">Accessibility Statement</a></div></div>
                </div>
            </footer>
        </main>
    );
}
