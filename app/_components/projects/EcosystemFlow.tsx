'use client';

import { useState } from 'react';
import { LayoutTemplate, Server, Database, ArrowRight } from 'lucide-react';

interface FlowStage {
    id: 'client' | 'api' | 'data';
    step: string;
    title: string;
    subtitle: string;
    protocol: string;
    endpoint: string;
    latency: string;
    icon: 'ui' | 'api' | 'db';
}

const FLOW_STAGES: FlowStage[] = [
    {
        id: 'client',
        step: '01',
        title: 'UI / Next.js',
        subtitle: 'React 19 • SSR',
        protocol: 'HTTPS / JSON',
        endpoint: 'SSR + Client Hydration • Tailwind v4',
        latency: '99 Score',
        icon: 'ui',
    },
    {
        id: 'api',
        step: '02',
        title: 'API / Node',
        subtitle: 'REST • Python',
        protocol: 'Prisma ORM',
        endpoint: 'POST /api/v1/sync • Auth Middleware',
        latency: '18ms',
        icon: 'api',
    },
    {
        id: 'data',
        step: '03',
        title: 'SQL / IA',
        subtitle: 'Postgres • LLM',
        protocol: 'Stream',
        endpoint: 'Neon PostgreSQL + Gemini Inference',
        latency: '200 OK',
        icon: 'db',
    },
];

export function EcosystemFlow() {
    const [activeStage, setActiveStage] = useState<FlowStage['id']>('api');

    const currentStage = FLOW_STAGES.find((s) => s.id === activeStage) || FLOW_STAGES[1];

    return (
        <div className="w-full lg:w-[445px] xl:w-[470px] shrink-0">
            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/90 backdrop-blur-xs p-3.5 sm:p-4 shadow-2xs">
                {/* Barra superior estilo telemetria */}
                <div className="flex items-center justify-between px-1 pb-3 mb-3 border-b border-slate-200/80">
                    <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-600">
                            Pipeline Full-Stack
                        </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                        clique p/ inspecionar camada
                    </span>
                </div>

                {/* Fluxo horizontal limpo de 3 camadas */}
                <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1.5 sm:gap-2">
                    {FLOW_STAGES.map((stage, idx) => {
                        const isSelected = stage.id === activeStage;
                        return (
                            <div key={stage.id} className="contents">
                                <button
                                    type="button"
                                    onClick={() => setActiveStage(stage.id)}
                                    onMouseEnter={() => setActiveStage(stage.id)}
                                    className={`group relative rounded-xl p-2.5 sm:p-3 text-left transition-all duration-200 cursor-pointer border ${
                                        isSelected
                                            ? 'bg-[#0b132b] text-white border-[#0b132b] shadow-md -translate-y-0.5'
                                            : 'bg-white text-slate-900 border-slate-200/90 hover:border-[#273469]/50 shadow-2xs'
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-1 mb-2">
                                        <span
                                            className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors ${
                                                isSelected
                                                    ? 'bg-white/15 text-emerald-400'
                                                    : 'bg-slate-100 text-[#0b132b] group-hover:bg-[#0b132b] group-hover:text-white'
                                            }`}
                                        >
                                            {stage.icon === 'ui' ? (
                                                <LayoutTemplate className="w-3.5 h-3.5" />
                                            ) : stage.icon === 'api' ? (
                                                <Server className="w-3.5 h-3.5" />
                                            ) : (
                                                <Database className="w-3.5 h-3.5" />
                                            )}
                                        </span>
                                        <span
                                            className={`text-[9px] font-mono font-bold ${
                                                isSelected ? 'text-emerald-400' : 'text-slate-400'
                                            }`}
                                        >
                                            {stage.step}
                                        </span>
                                    </div>

                                    <div className="font-mono font-bold text-[11px] sm:text-xs leading-tight truncate">
                                        {stage.title}
                                    </div>
                                    <div
                                        className={`font-mono text-[9px] sm:text-[10px] mt-0.5 truncate ${
                                            isSelected ? 'text-slate-300' : 'text-slate-500'
                                        }`}
                                    >
                                        {stage.subtitle}
                                    </div>
                                </button>

                                {idx < FLOW_STAGES.length - 1 && (
                                    <div className="flex flex-col items-center justify-center px-0.5">
                                        <span className="w-5 h-5 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#273469] shadow-2xs">
                                            <ArrowRight className="w-3 h-3" />
                                        </span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Rodapé dinâmico mostrando a camada selecionada */}
                <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-center justify-between gap-2 px-1 text-[10px] sm:text-[11px] font-mono">
                    <span className="text-slate-600 truncate">
                        <strong className="text-[#0b132b]">{currentStage.protocol}:</strong>{' '}
                        {currentStage.endpoint}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold shrink-0">
                        {currentStage.latency}
                    </span>
                </div>
            </div>
        </div>
    );
}
