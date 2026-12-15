'use client';

import { useState, useMemo, useEffect } from 'react';
import {
    Settings,
    ArrowUpRight,
    Microscope,
    Cpu,
    FileText,
    Search,
    RotateCcw,
    SearchX,
    ArrowRight,
    Play,
    PlayCircle,
    Box,
    Wind,
    Layers,
    Activity,
    Terminal,
    Radio,
    Image as ImageIcon,
    Film,
    X,
    Share2,
    Cog,
    Flame,
    Ruler,
    Gauge,
    Bot,
    ShieldAlert,
    Zap,
    Sparkles,
    ExternalLink,
    GitBranch,
    GraduationCap,
} from 'lucide-react';
import {
    ENGINEERING_CATEGORIES,
    ENGINEERING_RESEARCH_CARDS,
    ITAQUAERO_PILLAR_DETAILS,
    EngineeringCategory,
    EngineeringModuleProject,
    ItaquaeroPillarDetail,
    MediaType,
} from '@/app/_constants/engineeringCatalog';

export interface DbEngineeringProject {
    id: string;
    code?: string | null;
    title: string;
    description: string;
    category: string;
    software: string[];
    mediaType?: string | null;
    status?: string | null;
    deliverables?: string | null;
    imageUrl?: string | null;
    videoUrl?: string | null;
    repoUrl?: string | null;
    featured?: boolean;
    order?: number;
}

export interface DbScientificInitiation {
    id: string;
    title: string;
    badge?: string | null;
    institution?: string | null;
    advisor?: string | null;
    agency?: string | null;
    period?: string | null;
    status?: string | null;
    description: string;
    results?: string | null;
    tags?: string[];
    articleUrl?: string | null;
    repoUrl?: string | null;
    order?: number;
}

interface EngineeringCatalogClientProps {
    dbProjects?: DbEngineeringProject[];
    dbScientificInitiations?: DbScientificInitiation[];
}

interface ModalData {
    categoryLabel: string;
    title: string;
    description: string;
    tools: string;
    deliverables: string;
    status: string;
    imageUrl?: string;
    videoUrl?: string;
    repoUrl?: string;
    articleUrl?: string;
    tags?: string[];
    extraMeta?: { label: string; value: string }[];
    codeHint?: string;
    isItaquaero?: boolean;
    isResearch?: boolean;
}

const VALID_MEDIA_TYPES: MediaType[] = ['video', 'cad', 'fea', 'cfd', '3d', 'sim', 'app', 'iot'];

function normalizeMediaType(raw?: string | null): MediaType {
    if (raw && VALID_MEDIA_TYPES.includes(raw as MediaType)) {
        return raw as MediaType;
    }
    return 'cad';
}

function normalizeStatus(raw?: string | null): 'Planejado' | 'Em Desenvolvimento' | 'Concluído' {
    if (!raw) return 'Concluído';
    const lower = raw.toLowerCase();
    if (lower.includes('planej')) return 'Planejado';
    if (lower.includes('desenvolv') || lower.includes('andamento')) return 'Em Desenvolvimento';
    return 'Concluído';
}

function resolveCategoryIcon(categoryName: string): string {
    const q = categoryName.toLowerCase();
    const matched = ENGINEERING_CATEGORIES.find(
        (c) =>
            c.title.toLowerCase() === q ||
            c.shortTitle.toLowerCase() === q ||
            q.includes(c.shortTitle.toLowerCase().split(' ')[0])
    );
    if (matched) return matched.icon;
    if (q.includes('fluid') || q.includes('aero')) return 'wind';
    if (q.includes('estrutur') || q.includes('mater')) return 'layers';
    if (q.includes('termo') || q.includes('calor')) return 'flame';
    if (q.includes('manufat') || q.includes('usinag')) return 'ruler';
    if (q.includes('veicul') || q.includes('dinâm')) return 'gauge';
    if (q.includes('robót') || q.includes('automa')) return 'bot';
    if (q.includes('vibra')) return 'activity';
    if (q.includes('fadig') || q.includes('falh')) return 'shield-alert';
    if (q.includes('aditiv') || q.includes('3d')) return 'box';
    if (q.includes('energ')) return 'zap';
    if (q.includes('iot') || q.includes('telemetr')) return 'radio';
    if (q.includes('ia') || q.includes('intelig')) return 'sparkles';
    return 'cog';
}

function CategoryIcon({ name, className = 'w-5 h-5' }: { name: string; className?: string }) {
    switch (name) {
        case 'cog':
            return <Cog className={className} />;
        case 'layers':
            return <Layers className={className} />;
        case 'wind':
            return <Wind className={className} />;
        case 'flame':
            return <Flame className={className} />;
        case 'ruler':
            return <Ruler className={className} />;
        case 'gauge':
            return <Gauge className={className} />;
        case 'bot':
            return <Bot className={className} />;
        case 'activity':
            return <Activity className={className} />;
        case 'shield-alert':
            return <ShieldAlert className={className} />;
        case 'box':
            return <Box className={className} />;
        case 'zap':
            return <Zap className={className} />;
        case 'radio':
            return <Radio className={className} />;
        case 'sparkles':
            return <Sparkles className={className} />;
        case 'microscope':
            return <Microscope className={className} />;
        case 'cpu':
            return <Cpu className={className} />;
        default:
            return <FileText className={className} />;
    }
}

function MediaBadgeIcon({ mediaType }: { mediaType: MediaType }) {
    switch (mediaType) {
        case 'video':
            return <PlayCircle className="w-3.5 h-3.5 text-[#1c2541]" />;
        case 'cad':
            return <Box className="w-3.5 h-3.5 text-[#1c2541]" />;
        case 'fea':
            return <Cpu className="w-3.5 h-3.5 text-[#1c2541]" />;
        case 'cfd':
            return <Wind className="w-3.5 h-3.5 text-[#1c2541]" />;
        case '3d':
            return <Layers className="w-3.5 h-3.5 text-[#1c2541]" />;
        case 'sim':
            return <Activity className="w-3.5 h-3.5 text-[#1c2541]" />;
        case 'app':
            return <Terminal className="w-3.5 h-3.5 text-[#1c2541]" />;
        case 'iot':
            return <Radio className="w-3.5 h-3.5 text-[#1c2541]" />;
        default:
            return <ImageIcon className="w-3.5 h-3.5 text-[#1c2541]" />;
    }
}

const MEDIA_LABELS: Record<MediaType, string> = {
    video: 'Vídeo / Simulação',
    cad: 'Render 3D / CAD',
    fea: 'Malha FEA / Tensões',
    cfd: 'Escoamento CFD',
    '3d': 'Impressão 3D',
    sim: 'Simulação Numérica',
    app: 'Software / Cálculo',
    iot: 'Hardware / Telemetria',
};

interface EnrichedModuleProject extends EngineeringModuleProject {
    software?: string[];
    deliverables?: string;
    repoUrl?: string;
    featured?: boolean;
}

interface EnrichedEngineeringCategory extends Omit<EngineeringCategory, 'projects'> {
    projects: EnrichedModuleProject[];
}

export function EngineeringCatalogClient({
    dbProjects = [],
    dbScientificInitiations = [],
}: EngineeringCatalogClientProps) {
    const [selectedCategory, setSelectedCategory] = useState<number | 'all'>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState<'editorial' | 'grouped'>('editorial');
    const [modalData, setModalData] = useState<ModalData | null>(null);
    const [copied, setCopied] = useState(false);

    const hasDbProjects = dbProjects && dbProjects.length > 0;
    const hasDbResearch = dbScientificInitiations && dbScientificInitiations.length > 0;

    // Constrói as categorias dinamicamente do PostgreSQL quando houver projetos cadastrados;
    // caso contrário, usa o catálogo estruturado padrão (ENGINEERING_CATEGORIES).
    const allCategories: EnrichedEngineeringCategory[] = useMemo(() => {
        if (!hasDbProjects) {
            return ENGINEERING_CATEGORIES;
        }

        const grouped = new Map<string, DbEngineeringProject[]>();
        dbProjects.forEach((proj) => {
            const catKey = (proj.category || 'Engenharia Mecânica').trim();
            if (!grouped.has(catKey)) {
                grouped.set(catKey, []);
            }
            grouped.get(catKey)!.push(proj);
        });

        let globalCounter = 1;
        return Array.from(grouped.entries()).map(([catName, items], idx) => {
            const uniqueTools = Array.from(
                new Set(items.flatMap((i) => i.software || []).filter(Boolean))
            );
            const matchedTemplate = ENGINEERING_CATEGORIES.find(
                (c) => c.title.toLowerCase() === catName.toLowerCase()
            );

            return {
                id: idx + 1,
                title: catName,
                shortTitle: matchedTemplate?.shortTitle || catName,
                icon: resolveCategoryIcon(catName),
                tools:
                    uniqueTools.length > 0
                        ? uniqueTools.join(' • ')
                        : matchedTemplate?.tools || 'CAD • CAE • Manufatura',
                projects: items.map((item) => {
                    const fallbackCode = `ENG.${String(globalCounter++).padStart(2, '0')}`;
                    return {
                        code: item.code?.trim() || fallbackCode,
                        name: item.title,
                        desc: item.description,
                        mediaType: normalizeMediaType(item.mediaType),
                        status: normalizeStatus(item.status),
                        imageUrl: item.imageUrl || undefined,
                        videoUrl: item.videoUrl || undefined,
                        software: item.software || [],
                        deliverables: item.deliverables || undefined,
                        repoUrl: item.repoUrl || undefined,
                        featured: Boolean(item.featured),
                    };
                }),
            };
        });
    }, [dbProjects, hasDbProjects]);

    const totalProjectsCount = useMemo(
        () => allCategories.reduce((acc, cat) => acc + cat.projects.length, 0),
        [allCategories]
    );

    const filteredCategories = useMemo(() => {
        const q = searchQuery.toLowerCase().trim();
        return allCategories
            .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
            .map((cat) => {
                const matchingProjects = cat.projects.filter((proj) => {
                    if (!q) return true;
                    return (
                        proj.name.toLowerCase().includes(q) ||
                        proj.desc.toLowerCase().includes(q) ||
                        proj.code.toLowerCase().includes(q) ||
                        cat.title.toLowerCase().includes(q) ||
                        cat.tools.toLowerCase().includes(q) ||
                        (proj.software || []).some((s) => s.toLowerCase().includes(q))
                    );
                });
                return { ...cat, projects: matchingProjects };
            })
            .filter((cat) => cat.projects.length > 0);
    }, [allCategories, selectedCategory, searchQuery]);

    const totalShown = useMemo(
        () => filteredCategories.reduce((acc, cat) => acc + cat.projects.length, 0),
        [filteredCategories]
    );

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setModalData(null);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const resetFilters = () => {
        setSelectedCategory('all');
        setSearchQuery('');
    };

    const openProjectModal = (cat: EnrichedEngineeringCategory, proj: EnrichedModuleProject) => {
        setCopied(false);
        const toolsText =
            proj.software && proj.software.length > 0 ? proj.software.join(', ') : cat.tools;
        setModalData({
            categoryLabel: `ÁREA ${String(cat.id).padStart(2, '0')} • ${cat.title}`,
            title: `${proj.code} — ${proj.name}`,
            description: proj.desc,
            tools: toolsText,
            deliverables: proj.deliverables || 'Modelo CAD 3D, Simulação, Imagens & Vídeos',
            status: proj.status || 'Concluído',
            imageUrl: proj.imageUrl,
            videoUrl: proj.videoUrl,
            repoUrl: proj.repoUrl,
            tags: proj.software,
            codeHint: proj.code,
        });
    };

    const openItaquaeroModal = (pillar: ItaquaeroPillarDetail) => {
        setCopied(false);
        setModalData({
            categoryLabel: pillar.cat,
            title: pillar.title,
            description: pillar.fullDesc,
            tools: pillar.tools,
            deliverables: 'Aeronave Competição • Relatório Técnico SAE',
            status: 'Em Atividade • IFSP',
            isItaquaero: true,
        });
    };

    const openResearchModal = (ic: DbScientificInitiation) => {
        setCopied(false);
        const extraMeta: { label: string; value: string }[] = [];
        if (ic.institution) extraMeta.push({ label: 'Instituição', value: ic.institution });
        if (ic.advisor) extraMeta.push({ label: 'Orientação', value: ic.advisor });
        if (ic.agency) extraMeta.push({ label: 'Fomento / Modalidade', value: ic.agency });
        if (ic.period) extraMeta.push({ label: 'Período', value: ic.period });

        setModalData({
            categoryLabel: `${ic.badge || 'INICIAÇÃO CIENTÍFICA'} • TRILHA ACADÊMICA`,
            title: ic.title,
            description: ic.description,
            tools: ic.tags && ic.tags.length > 0 ? ic.tags.join(', ') : 'Pesquisa Científica & Simulação',
            deliverables: ic.results || 'Relatório Técnico, Artigo Científico & Validação Experimental',
            status: ic.status || 'Em andamento',
            articleUrl: ic.articleUrl || undefined,
            repoUrl: ic.repoUrl || undefined,
            tags: ic.tags,
            extraMeta,
            isResearch: true,
        });
    };

    const handleCopyReference = () => {
        if (!modalData) return;
        navigator.clipboard?.writeText(`Portfólio Engenharia Mecânica GA — ${modalData.title}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="blueprint-canvas min-h-screen text-slate-900 selection:bg-slate-900 selection:text-white">
            {/* Hero Section */}
            <section id="inicio" className="pt-12 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-300/80 shadow-2xs text-xs font-medium text-slate-700 mb-6">
                    <Settings className="w-3.5 h-3.5 text-slate-700 animate-[spin_12s_linear_infinite]" />
                    <span>Engenharia Mecânica &amp; Simulação</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
                    Projetos &amp; Competências em Engenharia
                </h1>
                <p className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto font-normal">
                    Do modelo 3D à peça fabricada, com validação por simulação computacional, análise estrutural e automação.
                </p>

                {/* Resumo Numérico Rápido */}
                <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-6 text-xs font-mono text-slate-600">
                    <span className="px-3.5 py-1.5 rounded-xl bg-white/90 border border-slate-200 shadow-2xs">
                        <strong className="text-slate-900">{allCategories.length}</strong> Áreas de Atuação
                    </span>
                    <span className="px-3.5 py-1.5 rounded-xl bg-white/90 border border-slate-200 shadow-2xs">
                        <strong className="text-slate-900">{totalProjectsCount}</strong> Projetos &amp; Módulos Técnicos
                    </span>
                    <span className="px-3.5 py-1.5 rounded-xl bg-white/90 border border-slate-200 shadow-2xs">
                        <strong className="text-[#1c2541]">CAD • FEA • CFD • IoT • IA</strong>
                    </span>
                </div>
            </section>

            {/* Seção Principal em Destaque: PROJETO ITAQUAERO */}
            <section id="itaquaero" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto mb-16">
                <div className="bg-white blueprint-dots rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-10 lg:p-12 relative overflow-hidden">
                    {/* Cabeçalho do Card Itaquaero + Diagrama Esquemático da Aeronave */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
                        <div className="max-w-xl">
                            <div className="flex items-center gap-2.5 mb-2 flex-wrap">
                                <span className="text-xs font-mono font-semibold tracking-widest uppercase text-[#273469]">
                                    SAE BRASIL AERODESIGN • IFSP
                                </span>
                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    Destaque Principal
                                </span>
                            </div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-3">
                                Projeto Itaquaero
                            </h2>
                            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                                Integrante ativo da equipe de Aerodesign, participando do projeto, simulação e fabricação de uma aeronave rádio-controlada para competição nacional.
                            </p>
                        </div>

                        {/* Ilustração Esquemática Geométrica da Aeronave */}
                        <div className="flex justify-center lg:justify-end shrink-0">
                            <svg
                                viewBox="0 0 320 120"
                                className="w-64 sm:w-72 h-auto text-[#0b132b] drop-shadow-2xs"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-label="Diagrama esquemático da aeronave Projeto Itaquaero"
                            >
                                <line x1="12" y1="60" x2="295" y2="60" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                                <circle cx="24" cy="60" r="5" fill="currentColor" />
                                <polygon points="55,60 95,16 175,16 215,60 175,104 95,104" stroke="currentColor" strokeWidth="2.2" fill="white" fillOpacity="0.65" />
                                <polygon points="242,60 264,34 286,34 295,60 286,86 264,86" stroke="currentColor" strokeWidth="2.2" fill="white" fillOpacity="0.65" />
                            </svg>
                        </div>
                    </div>

                    {/* 4 Pilares do Projeto Itaquaero */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {ITAQUAERO_PILLAR_DETAILS.map((pillar) => (
                            <div
                                key={pillar.id}
                                onClick={() => openItaquaeroModal(pillar)}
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

            {/* Seção Dinâmica: Iniciações Científicas & Pesquisa Aplicada */}
            <section id="pesquisa" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto mb-16">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                    <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
                            Trilha Acadêmica &amp; P&amp;D
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                            Iniciações Científicas &amp; Pesquisa Aplicada
                        </h2>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-white px-3.5 py-1.5 rounded-full border border-slate-200 shadow-2xs">
                        <span
                            className={`w-2 h-2 rounded-full ${
                                hasDbResearch ? 'bg-emerald-500' : 'bg-amber-400 animate-pulse'
                            }`}
                        />
                        {hasDbResearch
                            ? `${dbScientificInitiations.length} ${
                                  dbScientificInitiations.length === 1
                                      ? 'pesquisa registrada'
                                      : 'pesquisas registradas'
                              }`
                            : 'Seção conectada ao banco para ICs e artigos'}
                    </span>
                </div>

                {hasDbResearch ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {dbScientificInitiations.map((ic) => {
                            const isDone = (ic.status || '').toLowerCase().includes('conclu');
                            return (
                                <article
                                    key={ic.id}
                                    onClick={() => openResearchModal(ic)}
                                    className="cursor-pointer group bg-white hover:bg-slate-50/80 rounded-2xl border border-slate-200/90 hover:border-[#1c2541]/40 p-6 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-[#0b132b] text-white">
                                                {ic.badge || 'IC • IFSP'}
                                            </span>
                                            <span
                                                className={`inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                                                    isDone
                                                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                                        : 'bg-amber-50 text-amber-800 border-amber-200'
                                                }`}
                                            >
                                                <span
                                                    className={`w-1.5 h-1.5 rounded-full ${
                                                        isDone ? 'bg-emerald-500' : 'bg-amber-500'
                                                    }`}
                                                />
                                                {ic.status || 'Em andamento'}
                                            </span>
                                        </div>

                                        <h3 className="font-bold text-slate-900 text-base mb-1.5 group-hover:text-[#273469] transition-colors">
                                            {ic.title}
                                        </h3>

                                        {(ic.institution || ic.period) && (
                                            <p className="text-[11px] font-mono text-slate-500 mb-2.5">
                                                {[ic.institution, ic.period].filter(Boolean).join(' • ')}
                                            </p>
                                        )}

                                        <p className="text-xs text-slate-600 leading-relaxed mb-4">
                                            {ic.description}
                                        </p>

                                        {ic.tags && ic.tags.length > 0 && (
                                            <div className="flex flex-wrap gap-1.5 mb-4">
                                                {ic.tags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200/80 text-[10px] font-mono text-slate-700"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                                        <span className="truncate max-w-[70%]">
                                            {ic.advisor ? `Orient.: ${ic.advisor}` : ic.agency || 'Pesquisa Aplicada'}
                                        </span>
                                        <span className="inline-flex items-center gap-1 font-semibold text-[#0b132b] group-hover:translate-x-0.5 transition-transform">
                                            Detalhes <ArrowRight className="w-3 h-3" />
                                        </span>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {ENGINEERING_RESEARCH_CARDS.map((card, index) => (
                            <div
                                key={index}
                                className="bg-white/80 rounded-2xl border border-dashed border-slate-300 p-6 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700">
                                            {card.badge}
                                        </span>
                                        <CategoryIcon name={card.icon} className="w-4 h-4 text-slate-400" />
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
                )}
            </section>

            {/* Catálogo Completo das Áreas da Engenharia Mecânica */}
            <main id="catalogo" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-24">
                {/* Cabeçalho do Catálogo + Busca e Controles */}
                <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xs p-6 sm:p-8 mb-8">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
                        <div>
                            <span className="text-xs font-mono uppercase tracking-widest text-[#273469] font-semibold">
                                Portfólio Técnico Completo
                            </span>
                            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                                Áreas &amp; Projetos de Engenharia Mecânica
                            </h2>
                            <p className="text-sm text-slate-500 mt-1">
                                Filtre por especialidade ou busque por simulações, calculadoras, componentes e sistemas.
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
                                    placeholder="Buscar projeto (ex: redutor, CFD, fadiga)..."
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0b132b] focus:bg-white transition-all"
                                />
                            </div>
                            <select
                                value={viewMode}
                                onChange={(e) => setViewMode(e.target.value as 'editorial' | 'grouped')}
                                className="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0b132b]"
                            >
                                <option value="editorial">Cards Alternados (Destaque Visual)</option>
                                <option value="grouped">Agrupado por Área ({allCategories.length})</option>
                            </select>
                        </div>
                    </div>

                    {/* Pills de Filtro das Categorias */}
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                        <button
                            type="button"
                            onClick={() => setSelectedCategory('all')}
                            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                                selectedCategory === 'all'
                                    ? 'bg-slate-900 text-white shadow-2xs'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                        >
                            Todas as Áreas ({totalProjectsCount})
                        </button>
                        {allCategories.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                                    selectedCategory === cat.id
                                        ? 'bg-slate-900 text-white shadow-2xs'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                            >
                                {String(cat.id).padStart(2, '0')}. {cat.shortTitle}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Contador de Resultados */}
                <div className="flex items-center justify-between mb-6 px-1">
                    <p className="text-xs sm:text-sm text-slate-500">
                        {totalShown === 1
                            ? 'Exibindo 1 projeto encontrado'
                            : `Exibindo ${totalShown} projetos`}
                    </p>
                    {(selectedCategory !== 'all' || searchQuery !== '') && (
                        <button
                            type="button"
                            onClick={resetFilters}
                            className="text-xs font-semibold text-[#1c2541] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                            <RotateCcw className="w-3.5 h-3.5" /> Limpar filtros
                        </button>
                    )}
                </div>

                {/* Container de Projetos */}
                {totalShown === 0 ? (
                    <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
                            <SearchX className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1">Nenhum projeto encontrado</h3>
                        <p className="text-sm text-slate-500 mb-4">
                            Tente buscar por outro termo técnico ou selecione outra categoria.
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
                        {(() => {
                            let globalIndex = 0;
                            return filteredCategories.flatMap((cat) =>
                                cat.projects.map((proj) => {
                                    const isReversed = globalIndex % 2 === 1;
                                    globalIndex++;
                                    return (
                                        <EditorialEngineeringCard
                                            key={`${cat.id}-${proj.code}-${proj.name}`}
                                            project={proj}
                                            category={cat}
                                            isReversed={isReversed}
                                            onSelect={() => openProjectModal(cat, proj)}
                                        />
                                    );
                                })
                            );
                        })()}
                    </div>
                ) : (
                    <div className="space-y-10">
                        {filteredCategories.map((cat) => (
                            <section
                                key={cat.id}
                                className="bg-white/95 rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-2xs"
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-slate-100">
                                    <div className="flex items-center gap-3.5">
                                        <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                                            <CategoryIcon name={cat.icon} className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-mono font-bold text-[#273469]">
                                                    ÁREA {String(cat.id).padStart(2, '0')}
                                                </span>
                                                <span className="text-slate-300">•</span>
                                                <span className="text-xs font-mono text-slate-400">
                                                    {cat.projects.length}{' '}
                                                    {cat.projects.length === 1 ? 'projeto' : 'projetos'}
                                                </span>
                                            </div>
                                            <h3 className="text-lg sm:text-xl font-bold text-slate-900">{cat.title}</h3>
                                        </div>
                                    </div>
                                    <span className="text-[11px] font-mono text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200/70 self-start sm:self-center">
                                        {cat.tools}
                                    </span>
                                </div>

                                <div className="space-y-5">
                                    {cat.projects.map((proj, idx) => (
                                        <EditorialEngineeringCard
                                            key={`${cat.id}-${proj.code}-${proj.name}`}
                                            project={proj}
                                            category={cat}
                                            isReversed={idx % 2 === 1}
                                            onSelect={() => openProjectModal(cat, proj)}
                                        />
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                )}
            </main>

            {/* Modal de Detalhes do Projeto / IC */}
            {modalData && (
                <div
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setModalData(null);
                    }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs"
                >
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
                        {/* Área de Mídia */}
                        <div className="w-full h-56 sm:h-64 bg-slate-100 border-b border-slate-200 relative overflow-hidden flex items-center justify-center">
                            {modalData.videoUrl ? (
                                <video
                                    src={modalData.videoUrl}
                                    controls
                                    autoPlay
                                    muted
                                    loop
                                    className="w-full h-full object-cover"
                                />
                            ) : modalData.imageUrl ? (
                                <img
                                    src={modalData.imageUrl}
                                    alt={modalData.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : modalData.isResearch ? (
                                <div className="w-full h-full blueprint-dots bg-[#0b132b] text-white flex flex-col items-center justify-center p-6 text-center">
                                    <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mb-3">
                                        <GraduationCap className="w-6 h-6 text-emerald-400" />
                                    </div>
                                    <span className="text-xs font-mono uppercase tracking-widest text-slate-300 mb-1">
                                        {modalData.categoryLabel}
                                    </span>
                                    <h4 className="text-lg font-bold max-w-md">{modalData.title}</h4>
                                </div>
                            ) : modalData.isItaquaero ? (
                                <div className="w-full h-full blueprint-dots bg-[#0b132b] text-white flex flex-col items-center justify-center p-6 text-center">
                                    <span className="text-xs font-mono uppercase tracking-widest text-slate-300 mb-1">
                                        SAE BRASIL AERODESIGN • IFSP
                                    </span>
                                    <h4 className="text-lg font-bold">{modalData.title}</h4>
                                    <p className="text-[11px] font-mono text-slate-400 mt-1">
                                        Espaço para fotos da aeronave, ensaios e simulações
                                    </p>
                                </div>
                            ) : (
                                <div className="w-full h-full blueprint-dots bg-slate-100 flex flex-col items-center justify-center p-6 text-center">
                                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-[#1c2541] mb-2">
                                        <Film className="w-6 h-6" />
                                    </div>
                                    <p className="text-xs font-semibold text-slate-700">
                                        Área reservada para Imagem / Vídeo da Simulação
                                    </p>
                                    {modalData.codeHint && (
                                        <p className="text-[11px] font-mono text-slate-400 mt-1">
                                            Módulo #{modalData.codeHint} • Engenharia Mecânica GA
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="p-6 sm:p-8">
                            <div className="flex items-start justify-between gap-4 mb-4">
                                <div>
                                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#273469]">
                                        {modalData.categoryLabel}
                                    </span>
                                    <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                                        {modalData.title}
                                    </h3>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setModalData(null)}
                                    className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <p className="text-sm text-slate-600 leading-relaxed mb-6">{modalData.description}</p>

                            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80 mb-6 space-y-3">
                                {modalData.extraMeta &&
                                    modalData.extraMeta.map((m) => (
                                        <div key={m.label} className="flex items-center justify-between text-xs gap-4">
                                            <span className="text-slate-500 font-medium">{m.label}:</span>
                                            <span className="font-mono font-semibold text-slate-800 text-right">
                                                {m.value}
                                            </span>
                                        </div>
                                    ))}
                                <div className="flex items-center justify-between text-xs gap-4">
                                    <span className="text-slate-500 font-medium">Ferramentas &amp; Metodologia:</span>
                                    <span className="font-mono font-semibold text-slate-800 text-right">
                                        {modalData.tools}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-xs gap-4">
                                    <span className="text-slate-500 font-medium">
                                        {modalData.isResearch ? 'Resultados & Entregas:' : 'Entregáveis Técnicos:'}
                                    </span>
                                    <span className="font-mono font-semibold text-slate-800 text-right">
                                        {modalData.deliverables}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-xs gap-4">
                                    <span className="text-slate-500 font-medium">Status no Portfólio:</span>
                                    <span className="px-2.5 py-0.5 rounded-full bg-[#0b132b] text-white font-mono text-[11px]">
                                        {modalData.status}
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setModalData(null)}
                                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                                >
                                    Fechar
                                </button>
                                {modalData.articleUrl && (
                                    <a
                                        href={modalData.articleUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-900 text-xs font-semibold hover:bg-slate-200 transition-colors flex items-center gap-1.5"
                                    >
                                        <ExternalLink className="w-3.5 h-3.5" />
                                        <span>Ver Publicação</span>
                                    </a>
                                )}
                                {modalData.repoUrl && (
                                    <a
                                        href={modalData.repoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-900 text-xs font-semibold hover:bg-slate-200 transition-colors flex items-center gap-1.5"
                                    >
                                        <GitBranch className="w-3.5 h-3.5" />
                                        <span>Repositório</span>
                                    </a>
                                )}
                                <button
                                    type="button"
                                    onClick={handleCopyReference}
                                    className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors flex items-center gap-2 cursor-pointer"
                                >
                                    <Share2 className="w-3.5 h-3.5" />
                                    <span>{copied ? 'Copiado!' : 'Copiar Referência'}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function EditorialEngineeringCard({
    project,
    category,
    isReversed,
    onSelect,
}: {
    project: EnrichedModuleProject;
    category: EnrichedEngineeringCategory;
    isReversed: boolean;
    onSelect: () => void;
}) {
    const isAerodesignRelated =
        project.featured || project.code === '2.3' || project.code === '3.4' || project.code === '12.5';

    return (
        <article
            onClick={onSelect}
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
                                {category.shortTitle}
                            </span>
                            <span className="text-slate-300">•</span>
                            <span className="text-xs font-mono text-slate-400">#{project.code}</span>
                            {isAerodesignRelated ? (
                                <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#0b132b] text-white">
                                    {project.featured ? 'Destaque' : 'Sinergia Itaquaero'}
                                </span>
                            ) : (
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/80">
                                    {project.status}
                                </span>
                            )}
                        </div>

                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-2.5 group-hover:text-[#1c2541] transition-colors">
                            {project.name}
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed mb-4 max-w-2xl">{project.desc}</p>

                        {/* Tags de Software quando cadastradas no banco */}
                        {project.software && project.software.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {project.software.map((sw) => (
                                    <span
                                        key={sw}
                                        className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200/80 text-[11px] font-mono"
                                    >
                                        {sw}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b132b] group-hover:text-[#273469]">
                            <span>Ver mais</span>
                            <span className="w-6 h-6 rounded-full bg-slate-100 group-hover:bg-[#0b132b] group-hover:text-white flex items-center justify-center transition-colors">
                                <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                        </span>

                        <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                            {project.software && project.software.length > 0
                                ? project.software.slice(0, 3).join(' • ')
                                : category.tools}
                        </span>
                    </div>
                </div>

                {/* Bloco de Mídia */}
                <div className="w-full md:w-56 lg:w-64 h-44 sm:h-48 rounded-2xl border border-slate-200/90 overflow-hidden shrink-0 shadow-2xs">
                    {project.imageUrl ? (
                        <div className="relative w-full h-full">
                            <img
                                src={project.imageUrl}
                                alt={project.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            {project.videoUrl && (
                                <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-slate-950/80 text-white text-[10px] font-mono flex items-center gap-1 backdrop-blur-xs">
                                    <Play className="w-3 h-3 fill-current" /> Vídeo
                                </span>
                            )}
                        </div>
                    ) : (
                        <div className="w-full h-full blueprint-dots bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/80 flex flex-col items-center justify-center p-4 text-center relative overflow-hidden">
                            <svg
                                className="w-24 h-24 text-[#0b132b]/15 group-hover:scale-110 group-hover:text-[#0b132b]/25 transition-all duration-300"
                                viewBox="0 0 100 100"
                                fill="none"
                            >
                                <circle
                                    cx="50"
                                    cy="50"
                                    r="36"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeDasharray="4 3"
                                />
                                <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="1.5" />
                                <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="1" />
                                <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="1" />
                            </svg>
                            <div className="mt-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-slate-200/90 shadow-2xs text-[11px] font-mono text-slate-600">
                                <MediaBadgeIcon mediaType={project.mediaType} />
                                <span>{MEDIA_LABELS[project.mediaType]}</span>
                            </div>
                            <span className="mt-1.5 text-[10px] font-mono text-slate-400">
                                Espaço p/ mídia do projeto
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}
