"use client";

import { useEffect, useState } from "react";

import HeroImage from "../components/hero-image";
import { apiRequest } from "../../lib/api";
import {
    ArrowRight,
    ArrowUpRight,
    Activity,
    ShieldCheck,
    LockKeyhole,
    CheckCircle2,
    Zap,
    TrendingUp,
    Network,
    Database,
    RefreshCw,
    HeartPulse,
    Video,
    Server,
    Workflow,
    Store,
    CreditCard,
    Search,
    Cloud,
    Globe,
    Building2,
    Layers3,
    Radio,
    BadgeCheck,
    Code2,
    FileCheck,
} from "lucide-react";


const iconMap = {
    matching: Activity,
    ledger: Database,
    currency: Globe,
    fraud: ShieldCheck,
    ehr: Database,
    video: Video,
    portal: LockKeyhole,
    triage: HeartPulse,
    migration: Network,
    kubernetes: Server,
    partition: Layers3,
    cicd: RefreshCw,
    commerce: Store,
    checkout: CreditCard,
    search: Search,
    warehouse: Workflow,
};

const industries = [
    {
        number: "01",
        category: "FINANCIAL SERVICES & CAPITAL MARKETS",
        title: "FinTech & High-Frequency Systems",
        accent: "blue",
        description:
            "Modern financial ecosystems demand deterministic throughput and reliable compliance. We architect low-latency trading engines, resilient payment rails, and secure financial platforms designed to support demanding institutional workflows.",
        badges: ["SOC 2 Type II", "PCI-DSS", "ISO 27001"],
        features: [
            {
                icon: "matching",
                title: "Order Matching",
                description:
                    "Sub-second trade order matching with reliable transaction processing.",
            },
            {
                icon: "ledger",
                title: "WebSocket Ledgers",
                description:
                    "Real-time streaming ledgers with dependable data synchronization.",
            },
            {
                icon: "currency",
                title: "Multi-Currency Rails",
                description:
                    "Payment integrations supporting multiple currencies and financial networks.",
            },
            {
                icon: "fraud",
                title: "Anti-Fraud Telemetry",
                description:
                    "Intelligent transaction monitoring and automated fraud detection workflows.",
            },
        ],
        highlight: "Apex Markets",
        highlightText:
            "An engineered trading platform designed for high-volume transactions, real-time market intelligence, and reliable operations.",
        visual: "finance",
        dark: false,
    },
    {
        number: "02",
        category: "DIGITAL HEALTH & CLINICAL SCIENCES",
        title: "Healthcare & HealthTech",
        accent: "emerald",
        description:
            "We engineer secure healthcare platforms that prioritize patient privacy and clinical efficiency. From EHR interoperability to telemedicine and intelligent patient workflows, our solutions connect healthcare systems through dependable digital infrastructure.",
        badges: ["HIPAA Requirements", "HITECH", "FHIR Integration"],
        features: [
            {
                icon: "ehr",
                title: "EHR / EMR FHIR APIs",
                description:
                    "Structured integration and synchronization between clinical systems.",
            },
            {
                icon: "video",
                title: "Tele-Consultation",
                description:
                    "Secure video consultations and digital patient communication.",
            },
            {
                icon: "portal",
                title: "Encrypted Portals",
                description:
                    "Role-based access for patients, clinicians, and healthcare teams.",
            },
            {
                icon: "triage",
                title: "Automated Triage",
                description:
                    "Intelligent patient intake and automated clinical workflows.",
            },
        ],
        highlight: "HealthPulse Triage Engine",
        highlightText:
            "A healthcare workflow concept combining patient intake, clinical data integration, and secure communication.",
        visual: "health",
        dark: false,
    },
    {
        number: "03",
        category: "ENTERPRISE CLOUD & DISTRIBUTED PLATFORMS",
        title: "Enterprise SaaS & Cloud Infrastructure",
        accent: "cyan",
        description:
            "Transform complex legacy platforms into scalable, multi-tenant cloud applications. We build distributed architectures, resilient microservices, and automated deployment pipelines that support growing enterprise workloads.",
        badges: ["GDPR Readiness", "Multi-Tenant Architecture", "Cloud Native"],
        features: [
            {
                icon: "migration",
                title: "Microservices Migration",
                description:
                    "Modernize monolithic applications into independently deployable services.",
            },
            {
                icon: "kubernetes",
                title: "Container Orchestration",
                description:
                    "Containerized infrastructure with automated deployment and recovery.",
            },
            {
                icon: "partition",
                title: "Database Partitioning",
                description:
                    "Scalable database architecture and distributed data management.",
            },
            {
                icon: "cicd",
                title: "Automated CI/CD",
                description:
                    "Streamlined delivery pipelines with automated quality checks.",
            },
        ],
        highlight: "DataSync Labs Cloud Copilot",
        highlightText:
            "A cloud architecture concept focused on distributed workloads, tenant isolation, and infrastructure observability.",
        visual: "cloud",
        dark: true,
    },
    {
        number: "04",
        category: "HIGH-SCALE DIGITAL RETAIL & COMMERCE",
        title: "Omnichannel Retail & E-Commerce",
        accent: "violet",
        description:
            "Create connected shopping experiences across every customer touchpoint. We develop headless commerce platforms, intelligent product discovery, real-time inventory integrations, and high-performance storefronts.",
        badges: ["Headless Commerce", "Payment Integration", "ERP Connectivity"],
        features: [
            {
                icon: "commerce",
                title: "Headless Commerce",
                description:
                    "Modern Next.js storefronts connected to flexible commerce backends.",
            },
            {
                icon: "checkout",
                title: "Optimized Checkout",
                description:
                    "Streamlined payment experiences with secure transaction workflows.",
            },
            {
                icon: "search",
                title: "Intelligent Search",
                description:
                    "Semantic catalog discovery and smarter product search experiences.",
            },
            {
                icon: "warehouse",
                title: "ERP & Warehouse Sync",
                description:
                    "Inventory and order synchronization across connected business systems.",
            },
        ],
        highlight: "Lumina Living",
        highlightText:
            "A headless commerce architecture concept designed for performance, product discovery, and connected retail operations.",
        visual: "retail",
        dark: false,
    },
];

const compliance = [
    {
        icon: ShieldCheck,
        title: "SOC 2 Type II",
        status: "SECURITY FRAMEWORK",
        description:
            "A structured approach to security, availability, processing integrity, confidentiality, and privacy controls.",
        points: [
            "Security Control Monitoring",
            "Audit Event Management",
            "Access Management Policies",
        ],
        color: "blue",
    },
    {
        icon: LockKeyhole,
        title: "ISO 27001",
        status: "SECURITY STANDARD",
        description:
            "Information security management practices covering software delivery, infrastructure, and data protection.",
        points: [
            "Software Supply Chain Security",
            "Security Testing Workflows",
            "Cryptographic Key Management",
        ],
        color: "violet",
    },
    {
        icon: HeartPulse,
        title: "HIPAA / HITECH",
        status: "HEALTHCARE REQUIREMENTS",
        description:
            "Healthcare-focused safeguards for handling protected health information and controlling sensitive data access.",
        points: [
            "Protected Data Encryption",
            "Role-Based Access Controls",
            "Audit Logging & Monitoring",
        ],
        color: "emerald",
    },
];

function SectionLabel({ children, dark = false }) {
    return (
        <div
            className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] ${dark
                    ? "border-cyan-300/20 bg-cyan-300/10 text-cyan-300"
                    : "border-blue-100 bg-blue-50 text-blue-700"
                }`}
        >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            {children}
        </div>
    );
}

function Metric({ value, label, icon: Icon }) {
    return (
        <div className="group rounded-xl border border-white/10 bg-white/[0.045] p-5 transition duration-300 hover:border-cyan-300/30 hover:bg-white/[0.08]">
            <div className="mb-4 flex items-center justify-between">
                <Icon size={19} className="text-cyan-300" />
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            </div>
            <p className="text-[26px] font-bold tracking-tight text-white sm:text-[30px]">
                {value}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {label}
            </p>
        </div>
    );
}

function FeatureCard({ feature, dark }) {
    const Icon = iconMap[feature.icon] || Code2;

    return (
        <div
            className={`group rounded-xl border p-5 transition-all duration-300 hover:-translate-y-1 ${dark
                    ? "border-white/10 bg-white/[0.045] hover:border-cyan-300/30 hover:bg-white/[0.08]"
                    : "border-slate-200/80 bg-white hover:border-blue-200 hover:shadow-md hover:shadow-blue-950/5"
                }`}
        >
            <div
                className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition duration-300 group-hover:scale-110 ${dark
                        ? "bg-cyan-300/10 text-cyan-300"
                        : "bg-blue-50 text-blue-700"
                    }`}
            >
                <Icon size={21} strokeWidth={1.8} />
            </div>

            <h3 className={`mb-2 text-sm font-bold ${dark ? "text-white" : "text-slate-900"}`}>
                {feature.title}
            </h3>

            <p className={`text-xs leading-6 ${dark ? "text-slate-400" : "text-slate-500"}`}>
                {feature.description}
            </p>
        </div>
    );
}

function Badge({ children, dark }) {
    return (
        <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold ${dark
                    ? "border-white/10 bg-white/5 text-slate-300"
                    : "border-blue-100 bg-white text-slate-600"
                }`}
        >
            <CheckCircle2 size={12} className="text-cyan-500" />
            {children}
        </span>
    );
}

/* FINTECH VISUAL */

function FinanceVisual() {
    const metrics = [
        ["Trading Volume", "$45.8M"],
        ["Execution Speed", "0.42ms"],
        ["Transactions", "142.8K"],
        ["System Uptime", "99.99%"],
    ];

    return (
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b1425] p-5 shadow-lg shadow-blue-950/15 sm:p-5">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-blue-500/15 blur-[90px]" />

            <div className="relative mb-7 flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <Activity size={17} className="text-cyan-400" />
                        <p className="text-xs font-bold tracking-[0.2em] text-white">
                            APEX MARKETS
                        </p>
                    </div>
                    <p className="mt-2 text-xs text-slate-500">
                        Trading intelligence dashboard
                    </p>
                </div>

                <span className="flex items-center gap-2 rounded-full bg-emerald-400/10 px-3 py-2 text-xs font-bold text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    LIVE
                </span>
            </div>

            <div className="relative grid grid-cols-2 gap-3">
                {metrics.map(([label, value]) => (
                    <div
                        key={label}
                        className="rounded-xl border border-white/10 bg-white/[0.04] p-4"
                    >
                        <p className="text-xs font-medium text-slate-500">{label}</p>
                        <p className="mt-3 text-[20px] font-bold tracking-tight text-white sm:text-[18px]">
                            {value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="relative mt-4 rounded-xl border border-white/10 bg-[#111e33] p-4">
                <div className="mb-4 flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-300">
                        Market performance
                    </p>
                    <span className="text-xs font-bold text-emerald-400">+18.42%</span>
                </div>

                <svg viewBox="0 0 340 110" className="h-32 w-full" fill="none">
                    {[20, 50, 80].map((y) => (
                        <path
                            key={y}
                            d={`M0 ${y} H340`}
                            stroke="#334155"
                            strokeDasharray="4 5"
                        />
                    ))}
                    <path
                        d="M0 85 L30 67 L55 74 L80 39 L105 52 L135 25 L160 42 L185 29 L210 54 L235 19 L260 34 L285 13 L315 29 L340 7"
                        stroke="#22d3ee"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M0 85 L30 67 L55 74 L80 39 L105 52 L135 25 L160 42 L185 29 L210 54 L235 19 L260 34 L285 13 L315 29 L340 7 V110 H0Z"
                        fill="url(#financeGradient)"
                        opacity=".22"
                    />
                    <defs>
                        <linearGradient id="financeGradient" x1="170" y1="7" x2="170" y2="110" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#22d3ee" />
                            <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            <div className="relative mt-5 flex flex-wrap justify-between gap-3 text-xs font-semibold tracking-wider text-slate-500">
                <span>AES-256 ENCRYPTION</span>
                <span className="text-emerald-400">ALL SYSTEMS NORMAL</span>
            </div>
        </div>
    );
}

/* HEALTHCARE VISUAL */

function HealthVisual() {
    const records = [
        ["Patient Information", "PROTECTED"],
        ["Clinical Audit Trail", "ACTIVE"],
        ["Data Encryption", "AES-256"],
    ];

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-lg shadow-blue-950/5 sm:p-5">
            <div className="mb-7 flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <HeartPulse size={19} className="text-emerald-600" />
                        <p className="text-xs font-bold tracking-widest text-emerald-700">
                            HEALTHPULSE
                        </p>
                    </div>
                    <p className="mt-2 text-[15px] font-bold text-slate-900">
                        Clinical Data Monitor
                    </p>
                </div>
                <span className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
                    FHIR 4.0
                </span>
            </div>

            <div className="rounded-xl bg-slate-50 p-4 sm:p-5">
                <div className="mb-4 flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-500">
                        Patient vitality stream
                    </p>
                    <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        ACTIVE
                    </span>
                </div>

                <svg viewBox="0 0 340 100" className="h-32 w-full" fill="none">
                    {[25, 50, 75].map((y) => (
                        <path
                            key={y}
                            d={`M0 ${y} H340`}
                            stroke="#e2e8f0"
                            strokeDasharray="3 5"
                        />
                    ))}
                    <path
                        d="M0 51 H38 L48 35 L58 66 L70 51 H110 L122 15 L137 84 L151 51 H200 L213 37 L226 63 L239 51 H340"
                        stroke="#2563eb"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>

                <div className="flex justify-between text-xs text-slate-400">
                    <span>LIVE DATA STREAM</span>
                    <span>FHIR INTEGRATION</span>
                </div>
            </div>

            <div className="mt-4 space-y-2">
                {records.map(([label, value]) => (
                    <div
                        key={label}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3"
                    >
                        <span className="text-xs font-medium text-slate-600">
                            {label}
                        </span>
                        <span className="text-xs font-bold text-emerald-600">
                            {value}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* CLOUD VISUAL */

function CloudVisual() {
    const nodes = [
        {
            number: "01",
            title: "Envoy Edge Gateway",
            subtitle: "Global DNS · TLS 1.3",
            metric: "0.8ms",
            color: "text-blue-300 bg-blue-500/15",
        },
        {
            number: "02",
            title: "Distributed Auth Pods",
            subtitle: "OAuth2 · mTLS Mesh",
            metric: "99.99%",
            color: "text-cyan-300 bg-cyan-500/15",
        },
        {
            number: "03",
            title: "Isolated Tenant DB",
            subtitle: "Row Security · KMS",
            metric: "ACTIVE",
            color: "text-violet-300 bg-violet-500/15",
        },
    ];

    return (
        <div className="rounded-xl border border-white/10 bg-[#101b30] p-5 shadow-lg shadow-black/20 sm:p-5">
            <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                    <div className="flex items-center gap-2">
                        <Cloud size={19} className="text-cyan-300" />
                        <p className="text-xs font-bold tracking-widest text-white">
                            CLOUD INFRASTRUCTURE
                        </p>
                    </div>
                    <p className="mt-2 text-xs text-slate-400">
                        Distributed topology navigator
                    </p>
                </div>
                <span className="rounded-full bg-emerald-400/10 px-3 py-2 text-xs font-bold text-emerald-400">
                    RUNNING
                </span>
            </div>

            <div className="space-y-2">
                {nodes.map((node, index) => (
                    <div key={node.number}>
                        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                            <div
                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${node.color}`}
                            >
                                {node.number}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs font-bold text-white">{node.title}</p>
                                <p className="mt-1 text-xs text-slate-500">
                                    {node.subtitle}
                                </p>
                            </div>
                            <span className="text-xs font-bold text-emerald-400">
                                {node.metric}
                            </span>
                        </div>
                        {index !== nodes.length - 1 && (
                            <div className="ml-9 h-5 border-l border-dashed border-cyan-400/40" />
                        )}
                    </div>
                ))}
            </div>

            <div className="mt-5 rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4">
                <div className="flex items-center gap-2">
                    <Radio size={14} className="text-cyan-300" />
                    <span className="text-xs font-bold text-cyan-300">
                        SYSTEM TELEMETRY
                    </span>
                </div>
                <p className="mt-2 break-all font-mono text-xs text-slate-400">
                    pod/datasync-core-worker-7c4
                </p>
                <p className="mt-2 text-xs font-bold text-emerald-400">
                    ● SERVICE STATUS: OPERATIONAL
                </p>
            </div>
        </div>
    );
}

/* RETAIL VISUAL */

function RetailVisual() {
    const metrics = [
        ["Storefront Engine", "Next.js"],
        ["Warehouse ERP Bridge", "SAP / NetSuite"],
        ["Edge Cache", "Optimized"],
        ["Checkout Performance", "P99 <280ms"],
    ];

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-lg shadow-blue-950/5 sm:p-5">
            <div className="mb-7 flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <Store size={19} className="text-blue-700" />
                        <p className="text-xs font-bold tracking-widest text-blue-800">
                            RETAIL INTELLIGENCE
                        </p>
                    </div>
                    <p className="mt-2 text-xs text-slate-500">
                        Commerce performance dashboard
                    </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
                    ACTIVE
                </span>
            </div>

            <div className="mb-5 flex flex-col justify-between gap-4 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 p-5 sm:flex-row sm:items-center">
                <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Conversion velocity
                    </p>
                    <p className="mt-2 text-[34px] font-bold tracking-tight text-blue-700">
                        +42%
                    </p>
                    <p className="mt-2 text-xs font-semibold text-emerald-600">
                        Performance improvement
                    </p>
                </div>

                <div className="flex h-20 w-24 items-center justify-center self-center rounded-full border-[8px] border-blue-600 border-r-blue-100 bg-white text-sm font-bold text-blue-700">
                    99.4%
                </div>
            </div>

            <div className="space-y-2">
                {metrics.map(([label, value]) => (
                    <div
                        key={label}
                        className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3"
                    >
                        <span className="text-xs text-slate-600">{label}</span>
                        <span className="text-xs font-bold text-blue-700">
                            {value}
                        </span>
                    </div>
                ))}
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500">
                <TrendingUp size={15} className="text-emerald-500" />
                Connected commerce infrastructure
            </div>
        </div>
    );
}

function IndustryVisual({ type }) {
    switch (type) {
        case "finance":
            return <FinanceVisual />;
        case "health":
            return <HealthVisual />;
        case "cloud":
            return <CloudVisual />;
        default:
            return <RetailVisual />;
    }
}

function IndustrySection({ industry, reverse = false }) {
    const {
        number,
        category,
        title,
        description,
        badges,
        features,
        highlight,
        highlightText,
        visual,
        dark,
    } = industry;

    return (
        <section
            className={`relative overflow-hidden py-20 md:py-16 ${dark ? "dark-dynamic bg-[#0b1425] text-white" : "bg-[#f7f9ff] text-slate-900"
                }`}
        >
            {dark && (
                <>
                    <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
                    <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-[120px]" />
                </>
            )}

            <div className="relative mx-auto grid max-w-7xl items-center gap-5 px-5 sm:px-8 lg:grid-cols-12 lg:gap-5 lg:px-10">
                <div
                    className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""
                        }`}
                >
                    <div className="mb-5 flex items-center gap-3">
                        <span className={`text-xs font-bold tracking-widest ${dark ? "text-cyan-300" : "text-blue-600"}`}>
                            {number}
                        </span>
                        <span className={`h-px w-10 ${dark ? "bg-cyan-300/40" : "bg-blue-300"}`} />
                        <SectionLabel dark={dark}>{category}</SectionLabel>
                    </div>

                    <h2
                        className={`max-w-2xl text-[26px] font-bold leading-[1.13] tracking-tight sm:text-[30px] lg:text-[30px] ${dark ? "text-white" : "text-slate-950"
                            }`}
                    >
                        {title}
                    </h2>

                    <p
                        className={`mt-6 max-w-2xl text-[15px] leading-8 sm:text-[15px] ${dark ? "text-slate-400" : "text-slate-600"
                            }`}
                    >
                        {description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-2">
                        {(badges ?? []).map((badge) => (
                            <Badge key={badge} dark={dark}>
                                {badge}
                            </Badge>
                        ))}
                    </div>

                    <div className="mt-9 grid gap-4 sm:grid-cols-2">
                        {(features ?? []).map((feature) => (
                            <FeatureCard
                                key={feature.title}
                                feature={feature}
                                dark={dark}
                            />
                        ))}
                    </div>

                    <div
                        className={`group mt-7 flex items-center justify-between gap-4 rounded-xl border p-5 transition duration-300 ${dark
                                ? "border-white/10 bg-white/[0.05] hover:border-cyan-300/30"
                                : "border-slate-200 bg-white shadow-sm hover:border-blue-200 hover:shadow-lg"
                            }`}
                    >
                        <div>
                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-500">
                                Industry Case Highlight
                            </p>
                            <h3 className={`text-[15px] font-bold ${dark ? "text-white" : "text-slate-900"}`}>
                                {highlight}
                            </h3>
                            <p className={`mt-2 max-w-lg text-xs leading-6 ${dark ? "text-slate-400" : "text-slate-500"}`}>
                                {highlightText}
                            </p>
                        </div>

                        <a
                            href="/portfolio"
                            aria-label={`Explore ${highlight} case study`}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/20 transition hover:translate-x-1 hover:bg-blue-700"
                        >
                            <ArrowUpRight size={19} />
                        </a>
                    </div>
                </div>

                <div
                    className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""
                        }`}
                >
                    <div className="relative">
                        <div
                            className={`pointer-events-none absolute -inset-5 rounded-[35px] blur-3xl ${dark ? "bg-cyan-500/10" : "bg-blue-500/10"
                                }`}
                        />
                        <div className="relative transition duration-500 hover:-translate-y-2">
                            {industry.imageUrl ? (
                                <HeroImage
                                    src={industry.imageUrl}
                                    alt={`${title} industry`}
                                    unoptimized={industry.imageUrl.startsWith("http")}
                                />
                            ) : (
                                <IndustryVisual type={visual} />
                            )}
                        </div>
                        <div
                            className={`absolute -bottom-5 -right-3 hidden rounded-xl border px-5 py-4 shadow-md sm:block ${dark
                                    ? "border-white/10 bg-[#15243a] text-white"
                                    : "border-blue-100 bg-white text-slate-900"
                                }`}
                        >
                            <div className="flex items-center gap-2">
                                <ShieldCheck size={17} className="text-emerald-500" />
                                <span className="text-xs font-bold">
                                    ENGINEERED FOR RELIABILITY
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ComplianceCard({ item }) {
    const Icon = item.icon;

    const colorClasses = {
        blue: "bg-blue-50 text-blue-700",
        violet: "bg-violet-50 text-violet-700",
        emerald: "bg-emerald-50 text-emerald-700",
    };

    return (
        <div className="group rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5 md:p-5">
            <div className="mb-7 flex items-center justify-between">
                <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${colorClasses[item.color]}`}
                >
                    <Icon size={25} strokeWidth={1.8} />
                </div>
                <BadgeCheck size={22} className="text-emerald-500" />
            </div>

            <p className="mb-2 text-xs font-bold tracking-[0.15em] text-blue-600">
                {item.status}
            </p>

            <h3 className="text-[20px] font-bold tracking-tight text-slate-950">
                {item.title}
            </h3>

            <p className="mt-4 min-h-20 text-[15px] leading-7 text-slate-500">
                {item.description}
            </p>

            <div className="my-6 h-px bg-slate-100" />

            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-slate-400">
                Security Focus Areas
            </p>

            <ul className="space-y-4">
                {item.points.map((point) => (
                    <li
                        key={point}
                        className="flex items-start gap-3 text-xs font-medium leading-5 text-slate-600"
                    >
                        <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-emerald-500"
                        />
                        {point}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function IndustriesPage() {
    const [industryRecords, setIndustryRecords] = useState([]);
    const [industryLoading, setIndustryLoading] = useState(true);
    const [industryError, setIndustryError] = useState("");

    useEffect(() => {
        let active = true;
        apiRequest("/industries")
            .then((response) => {
                if (!active) return;
                if (!Array.isArray(response.items)) {
                    throw new Error("The industries API returned an invalid response.");
                }
                setIndustryRecords(response.items);
            })
            .catch((error) => {
                if (active) {
                    setIndustryError(
                        error instanceof Error ? error.message : "Could not load industries."
                    );
                }
            })
            .finally(() => {
                if (active) setIndustryLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    const publishedIndustries = industryRecords.map((item, index) => ({
        ...item,
        number: String(index + 1).padStart(2, "0"),
        category: item.title.toUpperCase(),
        badges: [],
        features: [],
        highlight: item.title,
        highlightText: item.description,
        visual: "finance",
        dark: false,
    }));

    return (
        <main className="w-full overflow-hidden bg-[#f8faff] font-sans">

            {/* HERO SECTION */}

            <section className="dark-dynamic relative overflow-hidden bg-[#091426] pb-20 pt-24 text-white md:pb-28 md:pt-32">
                <div className="pointer-events-none absolute -top-52 left-1/2 h-[650px] w-[950px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[150px]" />
                <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-cyan-400/10 blur-[130px]" />
                <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-indigo-600/10 blur-[120px]" />

                <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="grid items-center gap-5 lg:grid-cols-2 lg:gap-5">
                    <div className="max-w-4xl">
                        <SectionLabel dark>
                            INDUSTRY SOLUTIONS & ENGINEERING EXPERTISE
                        </SectionLabel>

                        <h1 className="max-w-4xl text-[30px] font-bold leading-[1.12] tracking-tight sm:text-[34px] md:text-[38px] lg:text-[40px]">
                            Engineering Resilient Systems for{" "}
                            <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                                High-Stakes Industries.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-2xl text-[15px] leading-8 text-slate-400 sm:text-[16px]">
                            We partner with ambitious businesses across fintech,
                            healthcare, enterprise SaaS, and retail to engineer scalable
                            digital infrastructure, secure applications, and intelligent
                            technology platforms.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-3">
                            <a
                                href="/contact"
                                className="group inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-md shadow-blue-600/25 transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
                            >
                                Discuss Your Project
                                <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </a>

                            <a
                                href="/portfolio"
                                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                            >
                                Explore Our Work
                                <ArrowRight size={17} />
                            </a>
                        </div>

                        <div className="mt-9 flex flex-wrap gap-x-7 gap-y-4 text-xs font-semibold tracking-wider text-slate-400 sm:text-xs">
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={14} className="text-emerald-400" />
                                ENGINEERING-LED DELIVERY
                            </span>
                            <span className="flex items-center gap-2">
                                <ShieldCheck size={14} className="text-cyan-300" />
                                SECURITY-FIRST ARCHITECTURE
                            </span>
                            <span className="flex items-center gap-2">
                                <Zap size={14} className="text-blue-300" />
                                SCALABLE DIGITAL SYSTEMS
                            </span>
                        </div>
                    </div>
                    <HeroImage
                        src="/images/heroes/industries-network.webp"
                        alt="Blue digital network connecting healthcare, finance, retail, and technology industries"
                    />
                    </div>

                    {/* HERO METRICS */}

                    <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
                        <Metric
                            value="99.9%"
                            label="Reliability Focus"
                            icon={Activity}
                        />
                        <Metric
                            value="24/7"
                            label="System Monitoring"
                            icon={Radio}
                        />
                        <Metric
                            value="4+"
                            label="Industry Domains"
                            icon={Building2}
                        />
                        <Metric
                            value="360°"
                            label="Engineering Approach"
                            icon={Workflow}
                        />
                    </div>

                    {/* HERO BOTTOM INFORMATION */}

                    <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl md:flex-row md:items-center md:px-7">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                                <Network size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-white">
                                    Built Around Your Industry
                                </p>
                                <p className="mt-1 text-xs text-slate-400">
                                    Purpose-built architecture. Practical engineering.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {["FinTech", "HealthTech", "Enterprise SaaS", "E-Commerce"].map(
                                (name) => (
                                    <span
                                        key={name}
                                        className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300"
                                    >
                                        {name}
                                    </span>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* INDUSTRY INTRODUCTION */}

            <section className="bg-white py-20 md:py-16">
                <div className="mx-auto max-w-7xl px-5 text-center sm:px-8 lg:px-10">
                    <div>
                        <SectionLabel>INDUSTRY EXPERTISE</SectionLabel>
                        <h2 className="mx-auto max-w-4xl text-[30px] font-bold leading-tight tracking-tight text-slate-950 sm:text-[34px] md:text-[38px]">
                            Purpose-Built Technology for{" "}
                            <span className="text-blue-600">Complex Industries.</span>
                        </h2>
                    </div>

                    <p className="mx-auto mt-5 max-w-3xl text-[16px] leading-8 text-slate-500">
                        We combine <span className="font-semibold text-sky-700">product thinking</span>,{" "}
                        <span className="font-semibold text-blue-700">modern architecture</span>, and{" "}
                        <span className="font-semibold text-[#102e60]">deep technical expertise</span>{" "}
                        to turn industry-specific challenges into secure, scalable solutions.
                    </p>
                </div>
            </section>

            {/* INDUSTRY SECTIONS */}

            {industryLoading ? (
                <p role="status" className="bg-white py-10 text-center text-sm text-slate-500">
                    Loading published industries...
                </p>
            ) : industryRecords.length > 0 ? (
                publishedIndustries.map((industry, index) => (
                    <IndustrySection
                        key={industry._id}
                        industry={industry}
                        reverse={index % 2 === 1}
                    />
                ))
            ) : industryError ? (
                <>
                    <p role="alert" className="bg-white py-4 text-center text-sm text-red-600">
                        Published industries could not be loaded. Showing the existing page content.
                    </p>
                    {industries.map((industry, index) => (
                        <IndustrySection
                            key={industry.number}
                            industry={industry}
                            reverse={index % 2 === 1}
                        />
                    ))}
                </>
            ) : (
                <p className="bg-white py-10 text-center text-sm text-slate-500">
                    No industries have been published yet.
                </p>
            )}

            {/* COMPLIANCE SECTION */}

            <section className="relative overflow-hidden bg-[#eff4ff] py-20 md:py-16">
                <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-300/20 blur-[120px]" />

                <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="mx-auto mb-14 max-w-3xl text-center">
                        <SectionLabel>
                            SECURITY, GOVERNANCE & COMPLIANCE
                        </SectionLabel>

                        <h2 className="text-[26px] font-bold leading-tight tracking-tight text-slate-950 sm:text-[30px] md:text-[34px]">
                            Security Is Not an Add-On.{" "}
                            <span className="text-blue-600">
                                It Is the Foundation.
                            </span>
                        </h2>

                        <p className="mt-6 text-[15px] leading-8 text-slate-600 sm:text-[15px]">
                            We consider security, data protection, and governance
                            throughout the engineering lifecycle, from system architecture
                            to deployment and ongoing maintenance.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        {compliance.map((item) => (
                            <ComplianceCard key={item.title} item={item} />
                        ))}
                    </div>

                    {/* COMPLIANCE STRIP */}

                    <div className="mt-8 flex flex-col gap-5 rounded-xl border border-blue-100 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between md:px-8">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                <FileCheck size={24} />
                            </div>
                            <div>
                                <p className="text-[15px] font-bold text-slate-900">
                                    Enterprise-Ready Engineering
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Security-conscious architecture and documented delivery practices.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-4 text-xs font-bold text-slate-600">
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={14} className="text-emerald-500" />
                                Access Controls
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={14} className="text-emerald-500" />
                                Security Reviews
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={14} className="text-emerald-500" />
                                Audit Readiness
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ENGINEERING APPROACH */}

            <section className="bg-white py-20 md:py-16">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    <div className="mb-14 max-w-2xl">
                        <SectionLabel>OUR ENGINEERING APPROACH</SectionLabel>

                        <h2 className="text-[26px] font-bold leading-tight tracking-tight text-slate-950 sm:text-[30px] md:text-[34px]">
                            From Complex Challenges to{" "}
                            <span className="text-blue-600">Production-Ready Systems.</span>
                        </h2>

                        <p className="mt-5 text-[15px] leading-7 text-slate-500 sm:text-[15px]">
                            A collaborative engineering process that prioritizes
                            architecture, transparency, technical quality, and long-term
                            business value.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            {
                                number: "01",
                                icon: Search,
                                title: "Discover & Strategize",
                                description:
                                    "Understand your business, industry workflows, technical challenges, and project objectives.",
                            },
                            {
                                number: "02",
                                icon: Layers3,
                                title: "Architect & Design",
                                description:
                                    "Define the technology stack, system architecture, security model, and product experience.",
                            },
                            {
                                number: "03",
                                icon: Code2,
                                title: "Engineer & Integrate",
                                description:
                                    "Build scalable applications, integrate essential systems, and validate engineering quality.",
                            },
                            {
                                number: "04",
                                icon: RocketIcon,
                                title: "Deploy & Optimize",
                                description:
                                    "Launch production-ready solutions, monitor performance, and continuously improve.",
                            },
                        ].map((step) => {
                            const Icon = step.icon;

                            return (
                                <div
                                    key={step.number}
                                    className="group rounded-xl border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-md hover:shadow-blue-950/5"
                                >
                                    <div className="mb-7 flex items-center justify-between">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                                            <Icon size={22} />
                                        </div>
                                        <span className="text-[26px] font-bold text-slate-100">
                                            {step.number}
                                        </span>
                                    </div>

                                    <h3 className="text-[15px] font-bold text-slate-900">
                                        {step.title}
                                    </h3>

                                    <p className="mt-3 text-xs leading-7 text-slate-500">
                                        {step.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}

            <section className="dark-dynamic relative overflow-hidden bg-[#091426] py-16 text-white md:py-16">
                <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]" />
                <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-[130px]" />

                <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
                    <SectionLabel dark>
                        LET&apos;S ENGINEER YOUR NEXT BIG IDEA
                    </SectionLabel>

                    <h2 className="mx-auto max-w-4xl text-[26px] font-bold leading-tight tracking-tight sm:text-[30px] md:text-[38px]">
                        Have an Industry Challenge?{" "}
                        <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-cyan-300 bg-clip-text text-transparent">
                            Let&apos;s Build the Solution.
                        </span>
                    </h2>

                    <p className="mx-auto mt-7 max-w-2xl text-[15px] leading-8 text-slate-400 sm:text-[16px]">
                        Connect with our engineering team to discuss your business
                        requirements, technical architecture, and the right digital
                        solution for your industry.
                    </p>

                    <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                        <a
                            href="/contact"
                            className="group inline-flex items-center justify-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-md shadow-blue-600/30 transition duration-300 hover:-translate-y-1 hover:bg-blue-500"
                        >
                            Start a Conversation
                            <ArrowUpRight
                                size={18}
                                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </a>

                        <a
                            href="/portfolio"
                            className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                        >
                            Explore Case Studies
                            <ArrowRight size={18} />
                        </a>
                    </div>

                    <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4 border-t border-white/10 pt-8 text-xs font-medium text-slate-400">
                        <span className="flex items-center gap-2">
                            <ShieldCheck size={14} className="text-cyan-300" />
                            Security-Conscious Engineering
                        </span>
                        <span className="flex items-center gap-2">
                            <Code2 size={14} className="text-cyan-300" />
                            Direct Engineering Collaboration
                        </span>
                        <span className="flex items-center gap-2">
                            <Globe size={14} className="text-cyan-300" />
                            Scalable Digital Solutions
                        </span>
                    </div>
                </div>
            </section>
        </main>
    );
}

function RocketIcon(props) {
    return <Zap {...props} />;
}
