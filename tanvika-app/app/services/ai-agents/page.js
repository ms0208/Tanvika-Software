"use client";

import { useState } from "react";
import CurrentYear from "../../components/current-year";
import {
    ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronUp,
    Bot, Workflow, Network, ShieldCheck, Database, BrainCircuit,
    Zap, Search, FileText, Headphones, ClipboardCheck, LockKeyhole,
    Gauge, Activity, Cpu, Code2, Send, CircleCheck, Sparkles,
    Layers, Terminal, Server, MessageSquare, GitBranch, Eye
} from "lucide-react";

const capabilities = [
    {
        icon: Workflow,
        tag: "Orchestration",
        title: "Agentic Orchestration",
        description: "Coordinate specialized AI agents through reliable planning, tool execution, memory, and handoffs. Build multi-agent workflows that remain observable and controllable.",
        stack: ["LangGraph", "CrewAI", "Function calling"],
    },
    {
        icon: Network,
        tag: "Retrieval & knowledge",
        title: "Vector & Hybrid RAG",
        description: "Connect enterprise knowledge to language models with semantic retrieval, metadata filtering, reranking, and grounded context assembly.",
        stack: ["Vector databases", "Hybrid search", "Reranking"],
    },
    {
        icon: BrainCircuit,
        tag: "Inference",
        title: "Inference Engines",
        description: "Deploy model-serving infrastructure tuned for throughput, latency, and cost. Add evaluation, fallback models, caching, and version controls.",
        stack: ["vLLM", "Model routing", "Evaluation"],
    },
    {
        icon: ShieldCheck,
        tag: "Governance",
        title: "Guardrails & Eval",
        description: "Put policy checks, structured output validation, sensitive-data controls, and continuous quality evaluation around every autonomous action.",
        stack: ["Policy controls", "Tracing", "Human review"],
    },
];

const workflows = [
    {
        icon: Headphones,
        tag: "Customer support automation",
        title: "Live-Action Customer Support Copilots",
        description: "Resolve complex support requests by combining CRM context, order data, policy retrieval, and approved operational tools. Keep people in control when an action needs review.",
        code: "intent → retrieve_context() → verify_policy() → draft_response()",
    },
    {
        icon: Search,
        tag: "Research & intelligence",
        title: "Internal Knowledge Graph & RFP Intelligence",
        description: "Transform internal documents into connected, searchable knowledge. Extract requirements, identify evidence, and generate traceable responses for complex proposals.",
        code: "ingest_docs() → entity_link() → evidence_map() → report",
    },
    {
        icon: ClipboardCheck,
        tag: "Document operations",
        title: "Multi-Step Document Extraction & Auditing",
        description: "Automate ingestion, classification, structured extraction, and validation across large document sets with confidence scoring and exception queues.",
        code: "classify → extract → validate → route_for_review",
    },
    {
        icon: MessageSquare,
        tag: "Voice & service",
        title: "Autonomous Lead Qualification & Voice Agents",
        description: "Build conversational agents that qualify inbound leads, capture structured details, schedule follow-ups, and synchronize approved outcomes with your CRM.",
        code: "listen() → qualify() → schedule() → sync_crm()",
    },
];

const faqs = [
    {
        q: "How do you prevent hallucinations in transactional actions?",
        a: "We separate language generation from action execution. Agents retrieve approved source data, validate arguments against schemas, apply policy and permission checks, and require human approval for sensitive or irreversible operations. Every tool call is logged for audit and replay.",
    },
    {
        q: "What is the delivery timeline for an enterprise-grade RAG system?",
        a: "A focused proof of concept can often be delivered in a few weeks once data access and success criteria are agreed. Production delivery depends on source-system complexity, security reviews, evaluation requirements, integrations, and deployment constraints.",
    },
    {
        q: "Can we deploy AI agents completely on-premises?",
        a: "Yes. We can design private-cloud, VPC, or on-premises deployments using approved model runtimes, isolated data services, private networking, and organization-managed identity and secrets.",
    },
    {
        q: "How do you manage ongoing LLM drift and performance regressions?",
        a: "We establish evaluation datasets and quality thresholds, then monitor traces, latency, token usage, retrieval quality, and task outcomes. Model or prompt changes pass regression tests and staged rollout before reaching production.",
    },
];

const metrics = [
    { value: "<1.1s", label: "P95 agent latency", detail: "Optimized retrieval and execution paths", icon: Gauge },
    { value: "0%", label: "Unverified actions", detail: "Policy-gated transactional operations", icon: ShieldCheck },
    { value: "8,000+", label: "Knowledge nodes", detail: "Connected enterprise content entities", icon: Database },
];

function Eyebrow({ children, dark = false }) {
    return (
        <div className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[.14em] ${dark
                ? "border-cyan-300/20 bg-cyan-300/[0.08] text-cyan-200"
                : "border-blue-200 bg-blue-50 text-blue-700"
            }`}>
            <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-cyan-300" : "bg-blue-600"}`} />
            {children}
        </div>
    );
}

function PrimaryButton({ children, href = "#contact" }) {
    return (
        <a href={href} className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:shadow-blue-600/30">
            {children}<ArrowRight size={14} />
        </a>
    );
}

function MetricCard({ item }) {
    const Icon = item.icon;
    return (
        <div className="rounded-xl border border-blue-100 bg-white p-5 shadow-[0_8px_24px_rgba(37,99,235,.05)]">
            <div className="flex items-center justify-between">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-slate-500">{item.label}</p>
                <Icon size={15} className="text-blue-600" />
            </div>
            <p className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{item.value}</p>
            <p className="mt-2 text-xs leading-5 text-slate-500">{item.detail}</p>
        </div>
    );
}

function Field({ label, children }) {
    return (
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
            {label}<span className="mt-2 block">{children}</span>
        </label>
    );
}

const inputClass = "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";

export default function AutonomousAIAgentsPage() {
    const [openFaq, setOpenFaq] = useState(0);
    const [form, setForm] = useState({
        name: "",
        email: "",
        company: "",
        deployment: "Private cloud / VPC",
        useCase: "",
    });
    const [submitted, setSubmitted] = useState(false);

    function updateForm(event) {
        setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    }

    function handleSubmit(event) {
        event.preventDefault();
        setSubmitted(true);
    }

    return (
        <main className="w-full overflow-hidden bg-[#f8faff] font-sans text-[#0B1C30]">
            {/* HERO — bright first */}
            <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-[#F8FAFF] to-[#EAF3FF]">
                <div className="pointer-events-none absolute -right-24 -top-28 h-[28rem] w-[28rem] rounded-full bg-blue-200/40 blur-3xl" />
                <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan-100/60 blur-3xl" />
                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1fr_1fr] lg:px-10">
                    <div>
                        <Eyebrow>AI orchestration & RAG systems</Eyebrow>
                        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-[-.035em] text-[#0B1120] sm:text-5xl lg:text-[3.55rem]">
                            Autonomous AI Agents & <span className="bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent">Enterprise RAG</span> for Mission-Critical Workflows
                        </h1>
                        <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-base">
                            Engineer intelligent agents that execute complex, secure enterprise
                            workflows autonomously—retrieving context, coordinating specialized
                            tools, and validating every action before it reaches real systems.
                        </p>
                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                            <PrimaryButton>Book Technical Architecture Brief</PrimaryButton>
                            <a href="#architecture" className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white/80 px-5 py-3 text-xs font-bold text-blue-700 transition hover:border-blue-400">
                                <Code2 size={14} /> Inspect Agentic Architecture
                            </a>
                        </div>
                        <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-500">
                            <span className="inline-flex items-center gap-1.5"><ShieldCheck size={12} className="text-emerald-600" /> Enterprise security patterns</span>
                            <span className="inline-flex items-center gap-1.5"><Activity size={12} className="text-blue-600" /> Observable agent execution</span>
                            <span className="inline-flex items-center gap-1.5"><LockKeyhole size={12} className="text-blue-600" /> Private deployment options</span>
                        </div>
                    </div>

                    {/* HERO VISUAL */}
                    <div className="relative mx-auto w-full max-w-xl">
                        <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-200/60 to-cyan-100/70 blur-2xl" />
                        <div className="relative overflow-hidden rounded-2xl border border-white bg-white p-3 shadow-[0_30px_90px_-35px_rgba(37,99,235,.4)]">
                            <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-3 pt-1">
                                <div className="flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /></div>
                                <span className="font-mono text-xs text-slate-400">AGENT CONTROL PLANE / LIVE</span>
                                <span className="flex items-center gap-1 text-xs font-bold text-emerald-600"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> ACTIVE</span>
                            </div>
                            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 p-5">
                                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(37,99,235,.13) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,.13) 1px, transparent 1px)", backgroundSize: "22px 22px" }} />
                                <div className="relative rounded-xl border border-white bg-white/90 p-4 shadow-xl backdrop-blur">
                                    <div className="flex items-center justify-between"><div><p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-700">Autonomous agent workspace</p><p className="mt-1 text-base font-extrabold">Mission Control</p></div><div className="rounded-lg bg-blue-50 p-2 text-blue-700"><Bot size={19} /></div></div>
                                    <div className="mt-5 grid grid-cols-3 gap-2">
                                        {[["842ms", "Avg. latency"], ["1536", "Docs indexed"], ["71.4%", "Task success"]].map(([v, l]) => <div key={l} className="rounded-lg bg-slate-50 p-2.5"><p className="text-base font-extrabold text-slate-900">{v}</p><p className="mt-1 text-xs text-slate-500">{l}</p></div>)}
                                    </div>
                                    <div className="mt-4 space-y-2">
                                        {[["Knowledge retrieval", "Complete", "bg-emerald-500"], ["Policy validation", "Passed", "bg-emerald-500"], ["Tool execution", "Running", "bg-blue-500"]].map(([name, status, color]) => <div key={name} className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2"><span className="text-xs font-semibold text-slate-600">{name}</span><span className="flex items-center gap-1.5 text-xs font-bold text-slate-500"><span className={`h-1.5 w-1.5 rounded-full ${color}`} />{status}</span></div>)}
                                    </div>
                                </div>
                                <div className="relative mt-3 rounded-lg bg-[#0B172B] p-3 font-mono text-xs leading-5 text-cyan-200">
                                    <div className="mb-1 flex justify-between text-slate-400"><span>agent_runtime.py</span><span>TRACE 0042</span></div>
                                    <p><span className="text-purple-300">await</span> agent.plan(task)</p>
                                    <p><span className="text-purple-300">await</span> rag.retrieve(context)</p>
                                    <p><span className="text-purple-300">await</span> policy.validate(action)</p>
                                    <p><span className="text-emerald-300">return</span> execute_with_trace()</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* METRICS */}
            <section className="bg-white py-8 sm:py-10">
                <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-3 sm:px-8 lg:px-10">
                    {metrics.map((item) => <MetricCard key={item.label} item={item} />)}
                </div>
                <p className="mx-auto mt-3 max-w-7xl px-5 text-xs text-slate-400 sm:px-8 lg:px-10">Illustrative interface metrics only. Replace with validated production measurements before publishing.</p>
            </section>

            {/* ENGINEERING CAPABILITIES */}
            <section id="architecture" className="bg-[#F0F7FF] py-20 md:py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="mb-10 max-w-3xl"><Eyebrow>Production-grade AI engineering</Eyebrow><h2 className="text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl">Engineered for Determinism, Scaled for Production</h2><p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">Move beyond fragile prompt chains. We design observable, governed AI systems that integrate with enterprise data, tools, and operational workflows.</p></div>
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {capabilities.map((item) => {
                            const Icon = item.icon;
                            return <article key={item.title} className="rounded-xl border border-blue-100 bg-white p-5 shadow-[0_8px_24px_rgba(37,99,235,.04)] transition hover:-translate-y-1 hover:shadow-lg">
                                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><Icon size={19} /></div>
                                <p className="font-mono text-xs font-bold uppercase tracking-[.14em] text-blue-600">{item.tag}</p>
                                <h3 className="mt-2 text-base font-extrabold text-slate-900">{item.title}</h3>
                                <p className="mt-3 text-xs leading-6 text-slate-500">{item.description}</p>
                                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">{item.stack.map((tag) => <span key={tag} className="rounded-md bg-blue-50 px-2 py-1 font-mono text-xs text-blue-700">{tag}</span>)}</div>
                            </article>;
                        })}
                    </div>

                    {/* EXECUTION FLOW PANEL */}
                    <div className="mt-7 overflow-hidden rounded-2xl border border-slate-700/70 bg-[#0B1120] p-5 text-white shadow-[0_20px_60px_rgba(15,23,42,.18)] sm:p-7">
                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center"><div><p className="font-mono text-xs font-bold uppercase tracking-[.16em] text-cyan-300">System execution map</p><h3 className="mt-2 text-lg font-extrabold">Autonomous RAG Execution Flow</h3></div><span className="w-fit rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 font-mono text-xs text-cyan-200">END-TO-END OBSERVABILITY</span></div>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                            {[
                                ["01", "Input & intent", "Understand the request, identify the task, and establish a safe execution plan.", "Intent schema · Task router"],
                                ["02", "Context retrieval", "Search enterprise sources, rerank evidence, and assemble grounded context.", "Hybrid search · RAG"],
                                ["03", "Tool calling", "Select approved tools, validate arguments, and execute controlled operations.", "Function calls · Policies"],
                                ["04", "Result validation", "Check output quality, record traces, and route exceptions for human review.", "Evaluation · Audit trail"],
                            ].map(([n, title, desc, meta]) => <div key={n} className="rounded-xl border border-white/10 bg-[#111F34] p-4"><div className="flex items-center justify-between"><span className="font-mono text-xs font-bold text-cyan-300">{n} / STEP</span><ArrowUpRight size={14} className="text-slate-500" /></div><h4 className="mt-4 text-sm font-bold">{title}</h4><p className="mt-2 min-h-[66px] text-xs leading-5 text-slate-400">{desc}</p><div className="mt-4 border-t border-white/10 pt-3 font-mono text-xs text-cyan-200">{meta}</div></div>)}
                        </div>
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3"><span className="flex items-center gap-2 text-xs font-semibold text-slate-300"><Activity size={13} className="text-emerald-300" /> Traceable execution · Policy checks · Human approval gates</span><span className="font-mono text-xs text-cyan-200">PERSISTENT AUDIT LOG ENABLED</span></div>
                    </div>
                </div>
            </section>

            {/* WORKFLOWS */}
            <section className="bg-white py-20 md:py-24">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="mb-10 grid gap-4 md:grid-cols-[1fr_.7fr] md:items-end"><div><Eyebrow>Enterprise use cases</Eyebrow><h2 className="max-w-2xl text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl">High-Impact Autonomous Workflows</h2></div><p className="max-w-lg text-base leading-7 text-slate-600 md:justify-self-end">Purpose-built agent systems for high-value enterprise operations, backed by governed data access and measurable outcomes.</p></div>
                    <div className="grid gap-4 md:grid-cols-2">
                        {workflows.map((item) => {
                            const Icon = item.icon;
                            return <article key={item.title} className="rounded-xl border border-blue-100 bg-[#FBFDFF] p-5 sm:p-6">
                                <div className="flex items-start justify-between gap-4"><div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><Icon size={19} /></div><span className="rounded-full border border-blue-100 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-blue-700">{item.tag}</span></div>
                                <h3 className="mt-5 text-lg font-extrabold tracking-tight text-slate-900">{item.title}</h3>
                                <p className="mt-3 text-xs leading-6 text-slate-600">{item.description}</p>
                                <div className="mt-5 rounded-lg border border-blue-100 bg-[#F0F7FF] px-4 py-3 font-mono text-xs leading-5 text-blue-800">{item.code}</div>
                            </article>;
                        })}
                    </div>
                </div>
            </section>

            {/* DATASYNC CASE STUDY */}
            <section className="bg-[#F0F7FF] py-16 md:py-20">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_16px_45px_rgba(15,23,42,.08)]">
                        <div className="grid lg:grid-cols-[1.05fr_.95fr]">
                            <div className="p-6 sm:p-9 lg:p-10">
                                <Eyebrow>Enterprise RAG case study</Eyebrow>
                                <h2 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-slate-950">DataSync Labs: Autonomous Multi-Turn Support Agent Swarm</h2>
                                <p className="mt-4 text-xs leading-6 text-slate-600">A coordinated agent workflow that retrieves product documentation, reasons over account context, and supports multi-step customer requests with grounded answers and clear escalation paths.</p>
                                <div className="mt-6 grid grid-cols-3 gap-3 border-y border-slate-100 py-5">
                                    {[["68%", "Resolution rate"], ["4.8/5", "Quality score"], ["2.4m", "Avg. task time"]].map(([v, l]) => <div key={l}><p className="text-2xl font-extrabold tracking-tight text-blue-700">{v}</p><p className="mt-1 text-xs leading-4 text-slate-500">{l}</p></div>)}
                                </div>
                                <div className="mt-5 flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-700"><Bot size={17} /></div><div><p className="text-xs font-bold text-slate-800">Multi-agent support workflow</p><p className="mt-1 text-xs text-slate-500">Retrieval · Reasoning · Validation · Escalation</p></div><span className="ml-auto text-xs font-bold text-blue-700">Read case study <ArrowRight size={12} className="ml-1 inline" /></span></div>
                                <p className="mt-4 text-xs text-slate-400">Illustrative case-study figures; replace with verified client-approved results.</p>
                            </div>
                            <div className="bg-[#0B1120] p-5 text-white sm:p-7">
                                <div className="flex items-center justify-between"><p className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">Agent swarm / runtime</p><span className="rounded-full bg-emerald-400/10 px-2.5 py-1 font-mono text-xs text-emerald-300">● ONLINE</span></div>
                                <div className="mt-5 rounded-xl border border-white/10 bg-[#111F34] p-4">
                                    <div className="flex items-center gap-3"><div className="rounded-lg bg-blue-600 p-2"><Network size={17} /></div><div><p className="text-xs font-bold">Supervisor Agent</p><p className="mt-1 text-xs text-slate-400">Task decomposition & routing</p></div></div>
                                    <div className="ml-5 mt-4 space-y-3 border-l border-cyan-400/40 pl-5">
                                        {[["Knowledge Agent", "Retrieves cited source passages"], ["Resolution Agent", "Plans and drafts next action"], ["Validation Agent", "Checks policy and response quality"]].map(([name, desc]) => <div key={name} className="relative rounded-lg border border-white/10 bg-[#0B1729] p-3"><span className="absolute -left-[26px] top-4 h-2 w-2 rounded-full bg-cyan-300 ring-4 ring-[#111F34]" /><p className="text-xs font-bold">{name}</p><p className="mt-1 text-xs text-slate-400">{desc}</p></div>)}
                                    </div>
                                </div>
                                <div className="mt-4 rounded-lg border border-white/10 bg-[#111F34] p-4"><div className="flex justify-between text-xs text-slate-400"><span>Task completion telemetry</span><span className="text-cyan-300">LIVE TRACE</span></div><div className="mt-3 flex h-12 items-end gap-1">{[30, 45, 38, 58, 52, 72, 66, 88, 76, 100, 82, 94].map((v, i) => <div key={i} style={{ height: `${v}%` }} className={`flex-1 rounded-t-sm ${i > 8 ? "bg-cyan-300" : "bg-blue-600"}`} />)}</div><div className="mt-3 flex justify-between font-mono text-xs text-slate-500"><span>START</span><span>RETRIEVE</span><span>VALIDATE</span><span>RESOLVE</span></div></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ZERO TRUST */}
            <section className="bg-white py-20 md:py-24">
                <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-10">
                    <div>
                        <Eyebrow>Security & governance</Eyebrow>
                        <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Zero-Trust AI Deployments for Regulated Industries</h2>
                        <p className="mt-4 text-base leading-7 text-slate-600">Enterprise AI must respect the same security, privacy, and governance boundaries as every other production system. We design layered controls from data ingestion through model inference and agent tool execution.</p>
                        <ul className="mt-7 space-y-4">
                            {[
                                ["Zero Data Retention (ZDR) Guarantees", "Define retention, logging, and model-provider data handling to match organizational policy."],
                                ["Private SaaS / Hosted GPU Clusters", "Isolate workloads with private networking, controlled access, and environment-level boundaries."],
                                ["HIPAA, SOC 2 Type II & GDPR Compatible", "Map system controls and evidence collection to the compliance obligations relevant to your deployment."],
                            ].map(([title, desc]) => <li key={title} className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700"><Check size={13} /></span><div><p className="text-xs font-extrabold text-slate-800">{title}</p><p className="mt-1 text-xs leading-5 text-slate-500">{desc}</p></div></li>)}
                        </ul>
                    </div>
                    <div className="rounded-2xl border border-blue-100 bg-[#F7FAFF] p-5 shadow-[0_12px_40px_rgba(37,99,235,.07)] sm:p-7">
                        <div className="flex items-center justify-between"><p className="text-base font-extrabold text-slate-900">Deployment security posture</p><span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-xs font-bold text-emerald-700">POLICY CONTROL</span></div>
                        <div className="mt-5 space-y-3">
                            {[
                                ["01", "Identity & access controls", "RBAC · SSO · Service identities"],
                                ["02", "Private data boundaries", "Encryption · Network isolation"],
                                ["03", "Model & prompt governance", "Approved models · Version controls"],
                                ["04", "Agent tool permissions", "Allow-lists · Schema validation"],
                                ["05", "Audit & observability", "Traces · Retention · Alerting"],
                            ].map(([n, title, desc]) => <div key={n} className="flex items-center gap-3 rounded-lg border border-blue-100 bg-white p-3"><span className="font-mono text-xs font-bold text-blue-600">{n}</span><div className="min-w-0 flex-1"><p className="text-xs font-bold text-slate-800">{title}</p><p className="mt-1 text-xs text-slate-500">{desc}</p></div><ShieldCheck size={15} className="shrink-0 text-emerald-600" /></div>)}
                        </div>
                        <div className="mt-4 rounded-lg bg-blue-50 p-3 text-xs leading-5 text-blue-800">Controls are scoped to your architecture and validated against the applicable requirements. No certification is implied by this design.</div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="bg-[#F0F7FF] py-20 md:py-24">
                <div className="mx-auto max-w-4xl px-5 sm:px-8">
                    <div className="mb-10 text-center"><Eyebrow>Technical clarity</Eyebrow><h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Frequently Asked Architectural Questions</h2></div>
                    <div className="space-y-2">
                        {faqs.map((item, index) => <div key={item.q} className="overflow-hidden rounded-xl border border-blue-100 bg-white">
                            <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index} className="flex w-full items-center gap-3 px-5 py-4 text-left text-xs font-bold text-slate-800 transition hover:text-blue-700 sm:px-6">
                                <span className="font-mono text-xs text-blue-600">0{index + 1}</span><span className="flex-1">{item.q}</span>{openFaq === index ? <ChevronUp size={15} className="text-blue-600" /> : <ChevronDown size={15} className="text-slate-400" />}
                            </button>
                            {openFaq === index && <div className="border-t border-blue-50 px-5 pb-5 pt-4 text-xs leading-6 text-slate-600 sm:px-6">{item.a}</div>}
                        </div>)}
                    </div>
                </div>
            </section>

            {/* DARK CTA */}
            <section id="contact" className="dark-dynamic relative overflow-hidden bg-[#0B1120] py-16 text-white md:py-20">
                <div className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[110px]" />
                <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="grid gap-8 rounded-2xl border border-white/10 bg-gradient-to-br from-[#172942] to-[#101B2E] p-6 shadow-2xl sm:p-9 lg:grid-cols-[1fr_.55fr] lg:items-center">
                        <div>
                            <Eyebrow dark>AI architecture engagement</Eyebrow>
                            <h2 className="max-w-2xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Architect Your Autonomous AI Engine Today</h2>
                            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">Talk to our AI systems engineers. Review your data sources, agent workflows, security requirements, and deployment boundaries to shape a production-ready architecture.</p>
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"><PrimaryButton>Book an AI Architecture Brief</PrimaryButton><span className="text-xs text-slate-400">No obligation · Technical discovery session</span></div>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-[#0B1729]/80 p-5">
                            <p className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">What we will review</p>
                            <ul className="mt-4 space-y-3">{["Enterprise data sources & access", "Agent workflow and tool boundaries", "Model selection and evaluation", "Security, hosting and governance", "Success metrics and rollout plan"].map((x) => <li key={x} className="flex gap-2 text-xs text-slate-300"><Check size={13} className="shrink-0 text-cyan-300" />{x}</li>)}</ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="dark-dynamic bg-[#080F1D] text-white">
                <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
                    <div className="mb-12 flex flex-col gap-5 rounded-xl border border-white/10 bg-[#111F34] p-5 sm:p-7 md:flex-row md:items-center md:justify-between">
                        <div><Eyebrow dark>Engineering newsletter</Eyebrow><h2 className="text-lg font-extrabold">Stay Ahead of Edge Systems & AI Architectures</h2><p className="mt-2 max-w-xl text-xs leading-5 text-slate-400">Practical insights on autonomous agents, RAG systems, secure infrastructure, and enterprise AI delivery.</p></div>
                        <form onSubmit={(e) => e.preventDefault()} className="flex w-full max-w-sm gap-2"><input type="email" required placeholder="engineering-lead@company.com" className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#0B1729] px-3 py-3 text-xs text-white outline-none placeholder:text-slate-500 focus:border-blue-500" /><button type="submit" className="shrink-0 rounded-lg bg-blue-600 px-4 py-3 text-xs font-bold text-white hover:bg-blue-500">Subscribe <ArrowRight size={12} className="ml-1 inline" /></button></form>
                    </div>
                    <div className="grid gap-8 border-b border-white/10 pb-9 sm:grid-cols-2 lg:grid-cols-4">
                        <div><h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">01 // AI disciplines</h3><ul className="mt-4 space-y-2.5 text-xs text-slate-400"><li>Autonomous AI Agents</li><li>Enterprise RAG Systems</li><li>AI Workflow Automation</li><li>LLM Integration & Evaluation</li><li>AI Governance & Guardrails</li></ul></div>
                        <div><h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">02 // Engineering & delivery</h3><ul className="mt-4 space-y-2.5 text-xs text-slate-400"><li>Selected Case Studies</li><li>Architecture & Discovery</li><li>ModelOps & Observability</li><li>Integration Engineering</li><li>Security & Reliability</li></ul></div>
                        <div><h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">03 // Global presence</h3><ul className="mt-4 space-y-2.5 text-xs text-slate-400"><li>India: Engineering Hub</li><li>United States: Remote Delivery</li><li>United Kingdom: Digital Services</li><li>Enterprise collaboration</li></ul></div>
                        <div><h3 className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-300">04 // Institutional rigor</h3><ul className="mt-4 space-y-2.5 text-xs text-slate-400"><li className="flex items-center gap-2"><ShieldCheck size={12} /> Security-first architecture</li><li className="flex items-center gap-2"><LockKeyhole size={12} /> Privacy-aware deployment</li><li className="flex items-center gap-2"><Activity size={12} /> Auditable AI operations</li></ul><a href="#contact" className="mt-4 inline-flex rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-500">Discuss an AI project <ArrowUpRight size={12} className="ml-1" /></a></div>
                    </div>
                    <div className="flex flex-col gap-3 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between"><p>© <CurrentYear /> Tanvika Software. All rights reserved.</p><div className="flex flex-wrap gap-4"><a href="#" className="hover:text-white">Privacy Policy</a><a href="#" className="hover:text-white">Terms of Service</a><a href="#" className="hover:text-white">Accessibility</a></div></div>
                </div>
            </footer>
        </main>
    );
}
