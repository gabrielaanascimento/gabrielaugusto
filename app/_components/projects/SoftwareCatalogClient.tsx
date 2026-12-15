'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
    Code2,
    ArrowUpRight,
    Search,
    RotateCcw,
    SearchX,
    ArrowRight,
    Terminal,
    Database,
    Globe,
    Smartphone,
    Cpu,
    Sparkles,
    Layers,
    ExternalLink,
    GitBranch,
    X,
    Share2,
} from 'lucide-react';
import { SOFTWARE_PROJECTS, SOFTWARE_SKILLS } from '@/app/_constants/software';
import { EcosystemFlow } from './EcosystemFlow';

interface SoftwareProjectRecord {
    id: string;
    title: string;
    description: string;
    category?: string | null;
    bannerText?: string;
    tags: string[];
    projectUrl?: string | null;
    githubUrl?: string | null;
}

interface SoftwareSkillGroupRecord {
    id?: string;
    category: string;
    skills: { id?: string; name: string; level?: string | null }[];
}

interface SoftwareCatalogClientProps {
    softwareProjects?: SoftwareProjectRecord[];
    softwareSkills?: SoftwareSkillGroupRecord[];
}

interface SoftwarePillar {
    id: string;
    cat: string;
    title: string;
    shortDesc: string;
    fullDesc: string;
    tools: string;
}

const SOFTWARE_ARCHITECTURE_PILLARS: SoftwarePillar[] = [
    {
        id: 'frontend',
        cat: 'ARQUITETURA FULL-STACK • UI/UX',
        title: 'Front-end Moderno & Interfaces Reativas',
        shortDesc:
            'Desenvolvimento de aplicações web e mobile com React, Next.js, React Native, TypeScript e Tailwind CSS focadas em fluidez e acessibilidade.',
        fullDesc:
            'Construção de interfaces responsivas e componentizadas utilizando React 19, Next.js App Router, TypeScript estrito e Tailwind CSS, aplicando padrões de design limpos, animações performáticas e SSR/ISR.',
        tools: 'React, Next.js, React Native, TypeScript, Tailwind CSS',
    },
    {
        id: 'backend',
        cat: 'ENGENHARIA DE BACK-END • APIS',
        title: 'APIs REST, Autenticação & Serviços Escaláveis',
        shortDesc:
            'Estruturação de servidores e regras de negócio em Node.js, Express, PHP e Python com integração segura entre clientes e bancos de dados.',
        fullDesc:
            'Desenvolvimento de APIs RESTful modulares, middlewares de autenticação, integração com APIs externas (incluindo GitHub API e Gemini API) e validação de dados ponta a ponta.',
        tools: 'Node.js, Express, Python, PHP, REST APIs',
    },
    {
        id: 'database',
        cat: 'PERSISTÊNCIA & MODELAGEM DE DADOS',
        title: 'Bancos Relacionais, NoSQL & Prisma ORM',
        shortDesc:
            'Modelagem de esquemas relacionais e não-relacionais com PostgreSQL, MySQL, SQLite, MongoDB e Firebase utilizando Prisma ORM.',
        fullDesc:
            'Estruturação de bancos de dados normalizados, migrations versionadas com Prisma, consultas otimizadas e persistência híbrida para aplicações web e sistemas de telemetria.',
        tools: 'PostgreSQL, Prisma ORM, MySQL, MongoDB, Firebase',
    },
    {
        id: 'iot-ai',
        cat: 'INTEGRAÇÃO FÍSICO-DIGITAL & IA',
        title: 'Automação, Inteligência Artificial & Telemetria',
        shortDesc:
            'Conexão entre software e engenharia: assistentes com LLMs (Gemini), dashboards de monitoramento e coleta de dados com ESP32 / Raspberry Pi.',
        fullDesc:
            'Criação de soluções inteligentes que unem desenvolvimento de software e engenharia mecânica, incluindo chatbots com IA, análise de dados em Python e plataformas de telemetria em tempo real.',
        tools: 'Gemini API, Python, ESP32, Raspberry Pi, Git / Vercel',
    },
];

const SOFTWARE_ROADMAP_CARDS = [
    {
        badge: 'ARQUITETURA • CLOUD',
        icon: 'layers',
        title: 'Sistemas Distribuídos & CI/CD',
        description:
            'Pipelines automatizados de build, testes e deploy contínuo em Vercel e ambientes containerizados com monitoramento de performance.',
        status: 'Stack: Next.js • Docker • Vercel',
    },
    {
        badge: 'IA & AUTOMAÇÃO',
        icon: 'sparkles',
        title: 'Agentes Inteligentes & Integração LLM',
        description:
            'Aplicações web integradas a modelos generativos para atendimento automatizado, análise técnica e suporte à decisão.',
        status: 'Stack: Gemini API • TypeScript • Python',
    },
    {
        badge: 'INDÚSTRIA 4.0 • IOT',
        icon: 'cpu',
        title: 'Dashboards de Telemetria & Sensores',
        description:
            'Interfaces web em tempo real conectadas a microcontroladores ESP32 e Raspberry Pi para aquisição e visualização de dados de engenharia.',
        status: 'Stack: WebSockets • MQTT • PostgreSQL',
    },
];

export function SoftwareCatalogClient({
    softwareProjects = [],
    softwareSkills = [],
}: SoftwareCatalogClientProps) {
    const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState<'editorial' | 'grouped'>('editorial');
    const [selectedProjectModal, setSelectedProjectModal] = useState<SoftwareProjectRecord | null>(null);
    const [selectedPillarModal, setSelectedPillarModal] = useState<SoftwarePillar | null>(null);
    const [copied, setCopied] = useState(false);

    // Usa projetos do banco Prisma ou fallback para SOFTWARE_PROJECTS
    const projects: SoftwareProjectRecord[] = useMemo(() => {
        if (softwareProjects && softwareProjects.length > 0) {
            return softwareProjects;
        }
        return SOFTWARE_PROJECTS.map((p) => ({
            id: p.id,
            title: p.title,
            description: p.description,
            category: p.category,
            bannerText: p.bannerText,
            tags: p.tags,
            projectUrl: p.link || null,
            githubUrl: null,
        }));
    }, [softwareProjects]);

    const skillGroups: SoftwareSkillGroupRecord[] = useMemo(() => {
        if (softwareSkills && softwareSkills.length > 0) {
            return softwareSkills;
        }
        return SOFTWARE_SKILLS;
    }, [softwareSkills]);

    const categories = useMemo(() => {
        const unique = Array.from(
            new Set(projects.map((p) => p.category || 'Web').filter(Boolean))
        );
        return ['Todos', ...unique];
    }, [projects]);

    const filteredProjects = useMemo(() => {
        const q = searchQuery.toLowerCase().trim();
        return projects.filter((proj) => {
            const cat = proj.category || 'Web';
            const matchesCat = selectedCategory === 'Todos' || cat === selectedCategory;
            if (!matchesCat) return false;
            if (!q) return true;
            return (
                proj.title.toLowerCase().includes(q) ||
                proj.description.toLowerCase().includes(q) ||
                cat.toLowerCase().includes(q) ||
                proj.tags.some((t) => t.toLowerCase().includes(q))
            );
        });
    }, [projects, selectedCategory, searchQuery]);

    const groupedByCategory = useMemo(() => {
        const map = new Map<string, SoftwareProjectRecord[]>();
        filteredProjects.forEach((proj) => {
            const cat = proj.category || 'Web';
            if (!map.has(cat)) map.set(cat, []);
            map.get(cat)!.push(proj);
        });
        return Array.from(map.entries());
    }, [filteredProjects]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setSelectedProjectModal(null);
                setSelectedPillarModal(null);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const resetFilters = () => {
        setSelectedCategory('Todos');
        setSearchQuery('');
    };

    const handleCopyReference = (title: string) => {
        navigator.clipboard?.writeText(`Portfólio Desenvolvimento de Software GA — ${title}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="blueprint-canvas min-h-screen text-slate-900 selection:bg-slate-900 selection:text-white">
            {/* Hero Section (Mesmo layout e proporções da página de Engenharia) */}
            <section id="inicio" className="pt-12 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-300/80 shadow-2xs text-xs font-medium text-slate-700 mb-6">
                    <Code2 className="w-3.5 h-3.5 text-slate-800" />
                    <span>Engenharia de Software &amp; Full-Stack</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
                    Projetos &amp; Arquitetura de Software
                </h1>
                <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto font-normal">
                    Do protótipo à aplicação em produção, com foco em performance, código limpo, APIs escaláveis e experiência do usuário.
                </p>

                {/* Resumo Numérico Rápido */}
                <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-6 text-xs font-mono text-slate-600">
                    <span className="px-3.5 py-1.5 rounded-xl bg-white/90 border border-slate-200 shadow-2xs">
                        <strong className="text-slate-900">{skillGroups.length}</strong> Pilares de Stack
                    </span>
                    <span className="px-3.5 py-1.5 rounded-xl bg-white/90 border border-slate-200 shadow-2xs">
                        <strong className="text-slate-900">{projects.length}</strong> Projetos Publicados
                    </span>
                    <span className="px-3.5 py-1.5 rounded-xl bg-white/90 border border-slate-200 shadow-2xs">
                        <strong className="text-[#1c2541]">React • Next.js • Node.js • PostgreSQL • IA</strong>
                    </span>
                </div>
            </section>

            {/* Seção Principal em Destaque (Mesmo estilo blueprint do card Projeto Itaquaero) */}
            <section id="destaque-dev" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto mb-16">
                <div className="bg-white blueprint-dots rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 lg:p-12 relative overflow-hidden">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
                        <div className="max-w-xl">
                            <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                                <span className="text-xs font-mono font-semibold tracking-widest uppercase text-[#273469]">
                                    FULL-STACK • CODE EXPLORER • CLOUD
                                </span>
                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    Stack Principal
                                </span>
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
                                Ecossistema Web, APIs &amp; Automação
                            </h2>
                            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                                Desenvolvimento ponta a ponta combinando interfaces modernas em React/Next.js, back-end estruturado em Node.js/Python e integração com bancos relacionais e IA.
                            </p>
                        </div>

                        {/* Fluxo Interativo de Arquitetura Full-Stack */}
                        <EcosystemFlow />
                    </div>

                    {/* 4 Pilares Tecnológicos */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {SOFTWARE_ARCHITECTURE_PILLARS.map((pillar) => (
                            <div
                                key={pillar.id}
                                onClick={() => {
                                    setCopied(false);
                                    setSelectedPillarModal(pillar);
                                }}
                                className="cursor-pointer group bg-white rounded-2xl border border-slate-200/90 border-l-4 border-l-[#0b132b] p-5 sm:p-6 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all"
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <h3 className="font-bold text-slate-900 text-base mb-1.5 group-hover:text-[#273469] transition-colors">
                                        {pillar.title}
                                    </h3>
                                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#0b132b] transition-colors shrink-0" />
                                </div>
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                    {pillar.shortDesc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Seção de Competências & Especialidades Técnicas */}
            <section id="stack" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto mb-16">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                    <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                            Competências &amp; Especialidades
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                            Stack Tecnológica &amp; Frentes de Evolução
                        </h2>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-white px-3 py-1.5 rounded-full border border-slate-200">
                        <span className="w-2 h-2 rounded-full bg-emerald-500" />
                        Código aberto &amp; repositórios inspecionáveis
                    </span>
                </div>

                {/* Cards das Skills cadastradas */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                    {skillGroups.map((group, idx) => (
                        <div
                            key={group.id || idx}
                            className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-2xs flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                                        STACK 0{idx + 1}
                                    </span>
                                    {idx === 0 ? (
                                        <Globe className="w-4 h-4 text-slate-400" />
                                    ) : idx === 1 ? (
                                        <Database className="w-4 h-4 text-slate-400" />
                                    ) : (
                                        <Terminal className="w-4 h-4 text-slate-400" />
                                    )}
                                </div>
                                <h3 className="font-bold text-slate-900 text-base mb-3">{group.category}</h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {group.skills.map((skill, sIdx) => (
                                        <span
                                            key={skill.id || sIdx}
                                            className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-xs font-mono text-slate-700"
                                        >
                                            {skill.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Cards de Evolução / Frentes Avançadas */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {SOFTWARE_ROADMAP_CARDS.map((card, index) => (
                        <div
                            key={index}
                            className="bg-white/80 rounded-2xl border border-dashed border-slate-300 p-6 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                                        {card.badge}
                                    </span>
                                    {card.icon === 'layers' ? (
                                        <Layers className="w-4 h-4 text-slate-400" />
                                    ) : card.icon === 'sparkles' ? (
                                        <Sparkles className="w-4 h-4 text-slate-400" />
                                    ) : (
                                        <Cpu className="w-4 h-4 text-slate-400" />
                                    )}
                                </div>
                                <h3 className="font-bold text-slate-800 text-base mb-2">{card.title}</h3>
                                <p className="text-xs text-slate-500 leading-relaxed">{card.description}</p>
                            </div>
                            <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-400">
                                {card.status}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Catálogo Completo de Projetos de Software */}
            <main id="catalogo" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-24">
                {/* Cabeçalho do Catálogo + Busca e Controles */}
                <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xs p-6 sm:p-8 mb-8">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
                        <div>
                            <span className="text-xs font-mono uppercase tracking-widest text-[#273469] font-semibold">
                                Repositórios &amp; Aplicações
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                                Projetos de Desenvolvimento de Software
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">
                                Filtre por plataforma ou busque por tecnologias, frameworks e funcionalidades.
                            </p>
                        </div>

                        {/* Barra de Busca e Filtro de Modo */}
                        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                            <div className="relative flex-1 sm:w-72">
                                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Buscar projeto (ex: React, Node, API)..."
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0b132b] focus:bg-white transition-all"
                                />
                            </div>
                            <select
                                value={viewMode}
                                onChange={(e) => setViewMode(e.target.value as 'editorial' | 'grouped')}
                                className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0b132b]"
                            >
                                <option value="editorial">Cards Alternados (Destaque Visual)</option>
                                <option value="grouped">Agrupado por Categoria</option>
                            </select>
                        </div>
                    </div>

                    {/* Pills de Filtro das Categorias */}
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                                    selectedCategory === cat
                                        ? 'bg-slate-900 text-white shadow-2xs'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                            >
                                {cat === 'Todos' ? `Todos os Projetos (${projects.length})` : cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Contador de Resultados */}
                <div className="flex items-center justify-between mb-6 px-1">
                    <p className="text-xs sm:text-sm text-slate-500">
                        {filteredProjects.length === 1
                            ? 'Exibindo 1 projeto encontrado'
                            : `Exibindo ${filteredProjects.length} projetos`}
                    </p>
                    {(selectedCategory !== 'Todos' || searchQuery !== '') && (
                        <button
                            type="button"
                            onClick={resetFilters}
                            className="text-xs font-semibold text-[#1c2541] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                            <RotateCcw className="w-3.5 h-3.5" /> Limpar filtros
                        </button>
                    )}
                </div>

                {/* Lista de Projetos */}
                {filteredProjects.length === 0 ? (
                    <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
                            <SearchX className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">Nenhum projeto encontrado</h3>
                        <p className="text-sm text-slate-500 mb-4">
                            Tente buscar por outra stack ou selecione outra categoria.
                        </p>
                        <button
                            type="button"
                            onClick={resetFilters}
                            className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                            Mostrar todos os projetos
                        </button>
                    </div>
                ) : viewMode === 'editorial' ? (
                    <div className="space-y-6">
                        {filteredProjects.map((project, idx) => (
                            <EditorialSoftwareCard
                                key={project.id}
                                project={project}
                                index={idx}
                                isReversed={idx % 2 === 1}
                                onOpenModal={() => {
                                    setCopied(false);
                                    setSelectedProjectModal(project);
                                }}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="space-y-10">
                        {groupedByCategory.map(([catName, catProjects]) => (
                            <section
                                key={catName}
                                className="bg-white/95 rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs"
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
                                    <div className="flex items-center gap-3.5">
                                        <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                                            {catName === 'Mobile' ? (
                                                <Smartphone className="w-5 h-5" />
                                            ) : catName === 'Back-end' ? (
                                                <Database className="w-5 h-5" />
                                            ) : (
                                                <Globe className="w-5 h-5" />
                                            )}
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-mono font-bold text-[#273469]">
                                                    CATEGORIA
                                                </span>
                                                <span className="text-slate-300">•</span>
                                                <span className="text-xs font-mono text-slate-400">
                                                    {catProjects.length} projetos
                                                </span>
                                            </div>
                                            <h3 className="text-lg sm:text-xl font-bold text-slate-900">{catName}</h3>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-5">
                                    {catProjects.map((project, idx) => (
                                        <EditorialSoftwareCard
                                            key={project.id}
                                            project={project}
                                            index={idx}
                                            isReversed={idx % 2 === 1}
                                            onOpenModal={() => {
                                                setCopied(false);
                                                setSelectedProjectModal(project);
                                            }}
                                        />
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                )}
            </main>

            {/* Modal de Detalhes do Projeto de Software */}
            {selectedProjectModal && (
                <div
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setSelectedProjectModal(null);
                    }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs"
                >
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
                        {/* Banner estilo terminal */}
                        <div className="w-full h-52 sm:h-60 bg-[#0b132b] blueprint-dots border-b border-slate-200 relative overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                            <span className="font-mono text-emerald-400 font-bold text-2xl sm:text-3xl tracking-wider mb-2">
                                {selectedProjectModal.bannerText || '</>'}
                            </span>
                            <span className="text-xs font-mono text-slate-300">
                                {selectedProjectModal.category || 'Desenvolvimento de Software'}
                            </span>
                        </div>

                        <div className="p-6 sm:p-8">
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <div>
                                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#273469]">
                                        DESENVOLVIMENTO DE SOFTWARE • {selectedProjectModal.category || 'Full-Stack'}
                                    </span>
                                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                                        {selectedProjectModal.title}
                                    </h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSelectedProjectModal(null)}
                                    className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <p className="text-sm text-slate-600 leading-relaxed mb-6">
                                {selectedProjectModal.description}
                            </p>

                            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 mb-6 space-y-3">
                                <div className="flex items-start justify-between text-xs gap-4">
                                    <span className="text-slate-500 font-medium shrink-0">Tecnologias:</span>
                                    <div className="flex flex-wrap justify-end gap-1.5">
                                        {selectedProjectModal.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono font-semibold text-slate-800"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex items-center justify-between text-xs gap-4">
                                    <span className="text-slate-500 font-medium">Categoria:</span>
                                    <span className="font-mono font-semibold text-slate-800">
                                        {selectedProjectModal.category || 'Aplicação Web'}
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setSelectedProjectModal(null)}
                                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                                >
                                    Fechar
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleCopyReference(selectedProjectModal.title)}
                                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-1.5 cursor-pointer"
                                >
                                    <Share2 className="w-3.5 h-3.5" />
                                    <span>{copied ? 'Copiado!' : 'Copiar Link'}</span>
                                </button>
                                {selectedProjectModal.projectUrl && (
                                    <a
                                        href={selectedProjectModal.projectUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-900 text-xs font-semibold hover:bg-slate-200 transition-colors flex items-center gap-1.5"
                                    >
                                        <ExternalLink className="w-3.5 h-3.5" />
                                        <span>Abrir App</span>
                                    </a>
                                )}
                                <Link
                                    href={`/project/${selectedProjectModal.id}`}
                                    className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors flex items-center gap-2"
                                >
                                    <GitBranch className="w-3.5 h-3.5" />
                                    <span>Explorar Código</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal dos 4 Pilares de Arquitetura */}
            {selectedPillarModal && (
                <div
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setSelectedPillarModal(null);
                    }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs"
                >
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
                        <div className="w-full h-48 blueprint-dots bg-[#0b132b] text-white flex flex-col items-center justify-center p-6 text-center">
                            <span className="text-xs font-mono uppercase tracking-widest text-slate-300 mb-1">
                                {selectedPillarModal.cat}
                            </span>
                            <h4 className="text-lg font-bold">{selectedPillarModal.title}</h4>
                        </div>
                        <div className="p-6 sm:p-8">
                            <p className="text-sm text-slate-600 leading-relaxed mb-6">
                                {selectedPillarModal.fullDesc}
                            </p>
                            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 mb-6 flex items-center justify-between text-xs gap-4">
                                <span className="text-slate-500 font-medium">Stack Principal:</span>
                                <span className="font-mono font-semibold text-slate-800 text-right">
                                    {selectedPillarModal.tools}
                                </span>
                            </div>
                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() => setSelectedPillarModal(null)}
                                    className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
                                >
                                    Fechar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function EditorialSoftwareCard({
    project,
    index,
    isReversed,
    onOpenModal,
}: {
    project: SoftwareProjectRecord;
    index: number;
    isReversed: boolean;
    onOpenModal: () => void;
}) {
    const categoryLabel = project.category || 'Web';
    const codeNumber = `DEV.${String(index + 1).padStart(2, '0')}`;

    return (
        <article
            onClick={onOpenModal}
            className="cursor-pointer group bg-white hover:bg-slate-50/70 rounded-3xl border border-slate-200/90 hover:border-[#1c2541]/40 p-5 sm:p-7 shadow-2xs hover:shadow-md transition-all"
        >
            <div
                className={`flex flex-col ${
                    isReversed ? 'md:flex-row-reverse' : 'md:flex-row'
                } items-stretch md:items-center justify-between gap-6 sm:gap-8`}
            >
                {/* Bloco de Texto */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#273469]">
                                {categoryLabel}
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="text-xs font-mono text-slate-400">#{codeNumber}</span>
                            <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#0b132b] text-white">
                                Software
                            </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-2.5 group-hover:text-[#1c2541] transition-colors">
                            {project.title}
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed mb-4 max-w-2xl">
                            {project.description}
                        </p>

                        {/* Tags de Stack */}
                        <div className="flex flex-wrap gap-1.5 mb-5">
                            {project.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200/80 text-[11px] font-mono"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="flex items-center gap-4">
                            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b132b] group-hover:text-[#273469]">
                                <span>Ver mais</span>
                                <span className="w-6 h-6 rounded-full bg-slate-100 group-hover:bg-[#0b132b] group-hover:text-white flex items-center justify-center transition-colors">
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                            </span>

                            <Link
                                href={`/project/${project.id}`}
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                            >
                                <GitBranch className="w-3.5 h-3.5" />
                                <span>Código-fonte</span>
                            </Link>
                        </div>

                        <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                            {project.tags.slice(0, 3).join(' • ')}
                        </span>
                    </div>
                </div>

                {/* Bloco Visual / Preview do Projeto */}
                <div className="w-full md:w-56 lg:w-64 h-44 sm:h-48 rounded-2xl border border-slate-200/90 overflow-hidden shrink-0 shadow-2xs bg-[#0b132b] flex flex-col items-center justify-center p-5 text-center relative">
                    <div
                        className="absolute inset-0 opacity-20"
                        style={{
                            backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
                            backgroundSize: '14px 14px',
                        }}
                    />
                    <span className="relative z-10 font-mono text-emerald-400 font-bold text-xl tracking-wide group-hover:scale-105 transition-transform duration-300">
                        {project.bannerText || '</>'}
                    </span>
                    <div className="relative z-10 mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono text-slate-200">
                        <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{categoryLabel}</span>
                    </div>
                </div>
            </div>
        </article>
    );
}
